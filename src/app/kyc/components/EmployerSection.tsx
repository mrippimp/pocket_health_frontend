import { FC } from "react";
import { useAuth } from "@clerk/nextjs";
import axiosInstance from "@/config/axiosConfig";
import { useQuery } from "@tanstack/react-query";

import TextField from "@/components/ui/inputs/TextField";
import Loading from "@/components/loadings/Loading";
import SelectField from "@/components/ui/inputs/SelectField";

interface EmployerSectionProps {
  Field: any;
}

const EmployerSection: FC<EmployerSectionProps> = ({ Field }) => {
  const { getToken } = useAuth();

  const { data: employers, isLoading } = useQuery({
    queryKey: ["employers"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/employer", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.employers;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <span className="col-span-2 font-medium text-md">Employer Section</span>

      {/* Details Section */}
      <span className="col-span-2 font-light text-md">Details</span>
      <Field name="occupation">
        {(field: any) => (
          <TextField label="Occupation" size="sm" field={field} />
        )}
      </Field>

      <Field name="title">
        {(field: any) => <TextField label="Title" size="sm" field={field} />}
      </Field>

      <Field name="employer">
        {(field: any) => (
          <SelectField
            label="Employer Name"
            placeholder="Select Employer Name"
            size="sm"
            field={field}
            isRequired
            isDisabled={isLoading}
            array={employers}
          />
        )}
      </Field>

      {/* Employer Address */}
      <span className="col-span-2 font-light text-md">Employer Address</span>
      <Field name="employerAddress.unitOrBldg">
        {(field: any) => (
          <TextField label="Unit or Bldg. Name" size="sm" field={field} />
        )}
      </Field>

      <Field name="employerAddress.street">
        {(field: any) => <TextField label="Street" size="sm" field={field} />}
      </Field>

      <Field name="employerAddress.barangay">
        {(field: any) => <TextField label="Barangay" size="sm" field={field} />}
      </Field>

      <Field name="employerAddress.cityOrTown">
        {(field: any) => (
          <TextField label="City/Town" size="sm" field={field} />
        )}
      </Field>

      <Field name="employerAddress.province">
        {(field: any) => <TextField label="Province" size="sm" field={field} />}
      </Field>

      <Field name="employerAddress.zipCode">
        {(field: any) => <TextField label="Zip Code" size="sm" field={field} />}
      </Field>

      <Field name="employerAddress.country">
        {(field: any) => <TextField label="Country" size="sm" field={field} />}
      </Field>
    </div>
  );
};

export default EmployerSection;
