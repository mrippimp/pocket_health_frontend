import { lguLists } from "@/app/landing-page/data/LGUList";
import Loading from "@/components/loadings/Loading";
import ExportCSVButton from "@/components/ui/buttons/ExportCSVButton";
import axiosInstance from "@/config/axiosConfig";
import { getDateToday } from "@/utils/date";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@heroui/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";

const LGUList = () => {
  const [exportData, setExportData] = useState([]);
  const [selectedLGU, setSelectedLGU] = useState(null);
  const { getToken } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["getMembersCount"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/user/members/count/", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    },
    select: (datas) => {
      return datas.reduce((acc: Record<string, number>, item: any) => {
        acc[item.name] = item.count;
        return acc;
      }, {});
    },
  });

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (lguName: string) => {
      const token = await getToken();

      const res = await axiosInstance.get("/user/members", {
        params: { employer: lguName },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const members = res.data.members;

      if (!members || members.length === 0) {
        throw new Error("No members found!");
      }

      return members;
    },
    onSuccess: async (data) => {
      setExportData(data);
      setSelectedLGU(data[0].employer.name);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  if (isLoading) return <Loading />;

  return (
    <div className="grid grid-cols-3 gap-20">
      {lguLists.map((lgu, key) => {
        return (
          <div
            className="flex flex-col items-center justify-center gap-2"
            key={key}
          >
            <Image
              alt={lgu.alt}
              src={lgu.src}
              width={lgu.width}
              height={lgu.height}
            />
            {selectedLGU === lgu.name ? (
              <ExportCSVButton
                label={`Download CVS File for ${lgu.name}`}
                datas={exportData}
                headers={[
                  { label: "Last Name", key: "lastName" },
                  { label: "First Name", key: "firstName" },
                  { label: "Middle Name", key: "middleName" },
                  { label: "Employer", key: "employer.name" },
                  { label: "Email Address", key: "email" },
                  { label: "Date of Birth", key: "dateOfBirth" },
                  { label: "Contact Number", key: "contactNumber" },
                ]}
                filename={`${lgu.name} Members as of ${getDateToday()}`}
              />
            ) : (
              <Button
                className="cursor-pointer"
                onPress={() => void mutateAsync(lgu.name)}
              >
                {isPending ? "Fetching..." : `Fetch data from ${lgu.name}`}
              </Button>
            )}

            <span>Members: {data?.[lgu.name] ?? 0}</span>
          </div>
        );
      })}
    </div>
  );
};

export default LGUList;
