import { FC, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import dayjs from "dayjs";
import {
  Button,
  Image,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import EDFTextField from "../inputs/EDFTextField";
import Link from "next/link";
import EDFTextAreaField from "../inputs/EDFTextAreaField";
import ModalLoading from "@/components/loadings/ModalLoading";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/nextjs";
import axiosInstance from "@/config/axiosConfig";

interface AdminEDFModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  userId?: string | null;
}

const AdminEDFModal: FC<AdminEDFModalProps> = ({
  isOpen,
  onOpenChange,
  userId,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const readyToPrintFn = useReactToPrint({ contentRef });
  const { getToken } = useAuth();

  const { data: user, isLoading } = useQuery({
    queryKey: ["user", userId],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(`/user/${userId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.user;
    },
    enabled: !!userId && isOpen,
  });

  const calculateAge = (dateOfBirth: string) => {
    return dayjs().diff(dayjs(dateOfBirth), "year");
  };

  const userAge = user?.dateOfBirth ? calculateAge(user.dateOfBirth) : "";
  const path = user?.eSignature?.eSignaturePath;

  const printHandler = () => {
    readyToPrintFn();
  };

  return (
    <Modal
      size="5xl"
      isDismissable={false}
      isKeyboardDismissDisabled={true}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      scrollBehavior="inside"
    >
      <ModalContent>
        <>
          <ModalHeader className="flex flex-col gap-1">
            Electronic Data Form (EDF)
          </ModalHeader>
          <ModalBody>
            {isLoading ? (
              <ModalLoading />
            ) : (
              <div
                ref={contentRef}
                className="container flex flex-col gap-4 p-4 mx-auto mt-5"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-start justify-center">
                    <Image
                      alt="InLife Logo"
                      src="/logo/inlife_logo.png"
                      width={230}
                    />
                  </div>
                  <div className="text-[10px] justify-end flex flex-col items-end">
                    <p>The Insular Life Assurance Company, Ltd.</p>
                    <p>Insular Life Corporate Centre, Insular Life Drive</p>
                    <p>
                      Filinvest Corporate City, Alabang, 1781 Muntinlupa City
                    </p>
                    <p>
                      E-mail: headofc@insular.com.ph • Website:
                      www.insularlife.com.ph
                    </p>
                    <p>
                      Tel.: (632) 8-582-1818 • Fax: (632) 8-771-1717 • VAT REG
                      TIN 000-464-124-000
                    </p>
                  </div>
                </div>

                {/* Form */}
                <div className="flex flex-col items-center justify-center">
                  {/* Form Header */}
                  <div className="flex flex-col items-center justify-center">
                    <p className="font-bold">
                      APPLICATION FOR GROUP INSURANCE PLAN
                    </p>
                    <p className="text-xs">
                      (Please send this back to Corporate Accounts Division)
                    </p>
                  </div>

                  {/* Form Body */}
                  <div className="border-1 border-black w-full flex flex-col text-[10px]">
                    <div className="flex flex-col px-2 border-black border-b-1">
                      <div className="font-bold">
                        Applicant: (Print in full)
                      </div>
                      <div className="flex items-center justify-between gap-6">
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <EDFTextField value={user?.lastName} />
                          <p>(Surname)</p>
                        </div>
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <EDFTextField value={user?.firstName} />
                          (First Name, Suffix)
                        </div>
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <EDFTextField
                            value={!user?.middleName ? "" : user.middleName}
                          />
                          (Middle Name)
                        </div>
                      </div>
                    </div>

                    <div className="flex border-black border-b-1">
                      <div className="flex items-center justify-center w-1/6 gap-2 px-2 border-black border-r-1">
                        <p className="font-bold">Age</p>
                        <EDFTextField value={userAge} />
                      </div>
                      <div className="flex items-center justify-center w-2/6 gap-5 border-black border-r-1">
                        <p className="font-bold">Sex</p>
                        <div className="flex gap-3">
                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="sex"
                              value="male"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.gender === "male" ? true : false
                              }
                              readOnly
                            />
                            <span className="text-[10px]">M</span>
                          </label>
                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="sex"
                              value="female"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.gender === "female" ? true : false
                              }
                              readOnly
                            />
                            <span className="text-[10px]">F</span>
                          </label>
                        </div>
                      </div>
                      <div className="flex items-center justify-center w-3/6 gap-2">
                        <p className="font-bold">For Female Applicant Only</p>
                        <div className="flex flex-col items-center justify-center w-1/2">
                          <p className="text-[9px]">
                            Mother&apos;s Maiden Surname
                          </p>
                          <EDFTextField value={""} />
                        </div>
                      </div>
                    </div>

                    <div className="flex border-black border-b-1">
                      <div className="flex items-center justify-center w-9/12 gap-2 px-2 border-black border-r-1">
                        <p className="font-bold">Civil Status</p>
                        <div className="flex gap-3">
                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="civilStatus"
                              value="single"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.civilStatus === "single" ? true : false
                              }
                            />
                            <span className="text-[10px]">Single</span>
                          </label>

                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="civilStatus"
                              value="married"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.civilStatus === "married" ? true : false
                              }
                            />
                            <span className="text-[10px]">Married</span>
                          </label>

                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="civilStatus"
                              value="widowed"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.civilStatus === "widowed" ? true : false
                              }
                            />
                            <span className="text-[10px]">Widowed</span>
                          </label>

                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="civilStatus"
                              value="annulled"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.civilStatus === "annulled" ? true : false
                              }
                            />
                            <span className="text-[10px]">Annulled</span>
                          </label>

                          <label className="flex items-center gap-1 pointer-events-none">
                            <input
                              type="radio"
                              name="civilStatus"
                              value="legallySeparated"
                              className="w-3 h-3 pointer-events-none accent-blue-600"
                              defaultChecked={
                                user?.civilStatus === "legally-separated"
                                  ? true
                                  : false
                              }
                            />
                            <span className="text-[10px]">
                              Legally Separated
                            </span>
                          </label>
                        </div>
                      </div>
                      <div className="flex items-center justify-center w-3/12 gap-2 px-2">
                        <p className="font-bold">Nationality</p>
                        <EDFTextField value={""} />
                      </div>
                    </div>

                    <div className="flex border-black border-b-1">
                      <div className="flex flex-col items-center justify-center w-3/12 px-1 border-black border-r-1">
                        <p className="font-bold text-[9px]">
                          EMPLOYER/UNION/ASSOCIATION
                        </p>
                        <EDFTextField value={user?.employer.name} />
                      </div>
                      <div className="flex flex-col items-center justify-center w-3/12 px-1 border-black border-r-1">
                        <p className="font-bold text-[9px]">POSITION</p>
                        <EDFTextField value={user?.occupation} />
                      </div>
                      <div className="flex flex-col items-center justify-center w-3/12 px-1 border-black border-r-1">
                        <p className="font-bold text-[8px]">
                          DATE HIRED/MEMBERSHIP
                        </p>
                        <EDFTextField value={""} />
                      </div>
                      <div className="flex flex-col items-center justify-center w-3/12 px-1">
                        <p className="font-bold text-[8px]">
                          DATE OF PERMANENT APPOINTMENT
                        </p>
                        <EDFTextField value={""} />
                      </div>
                    </div>

                    <div className="flex border-black border-b-1">
                      <div className="flex flex-col items-start justify-center w-2/12 px-1 border-black border-r-1">
                        <div className="w-full">
                          <p className="text-[9px]">
                            <span className="font-bold">Birthdate</span>
                            <span> (mm/dd/yy)</span>
                          </p>
                          <EDFTextField
                            value={dayjs(user?.dateOfBirth).format("MM/DD/YY")}
                          />
                        </div>
                        <div className="w-full">
                          <p className="font-bold text-[9px]">Birthplace</p>
                          <EDFTextField value={""} />
                        </div>
                        <div className="w-full">
                          <p className="font-bold text-[9px]">Religion</p>
                          <EDFTextField value={""} />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center w-5/12 border-black item-center border-r-1">
                        <div className="flex flex-col">
                          <div className="flex flex-col">
                            <p className="font-bold text-[9px] px-1">
                              Present Address
                            </p>
                            <div className="flex gap-1 p-1 border-black border-b-1">
                              <p className="text-[8px]">No./Street</p>
                              <EDFTextField
                                value={`${user?.presentAddress.houseNumber} ${user?.presentAddress.street} ${user?.presentAddress.village}`}
                              />
                            </div>
                          </div>
                          <div className="flex gap-1 p-1 border-black border-b-1">
                            <p className="text-[8px]">
                              Brgy./Town/Munincipality
                            </p>
                            <EDFTextField
                              value={`${user?.presentAddress.barangay}`}
                            />
                          </div>
                          <div className="flex gap-1 p-1 border-black border-b-1">
                            <p className="text-[8px]">City/Province</p>
                            <EDFTextField
                              value={`${user?.presentAddress.cityOrTown} ${user?.presentAddress.province}`}
                            />
                          </div>
                        </div>
                        <div className="flex">
                          <div className="flex flex-col w-6/12 border-black border-r-1">
                            <div className="flex p-1 border-black border-b-1">
                              <p className="text-[8px] w-28">Telephone No.</p>
                              <EDFTextField value={""} />
                            </div>
                            <div className="flex p-1">
                              <p className="text-[8px] w-28">Cell phone No.</p>
                              <EDFTextField value={user?.contactNumber} />
                            </div>
                          </div>
                          <div className="flex w-6/12">
                            <div className="flex flex-col items-center px-1 border-black border-r-1">
                              <p className="text-[8px]">Email Address</p>
                              <EDFTextAreaField value={user?.email} />
                            </div>
                            <div className="flex flex-col items-center px-1">
                              <p className="text-[8px]">Zip Code</p>
                              <EDFTextField
                                value={user?.presentAddress.zipCode}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col justify-center w-5/12 border-black item-center">
                        <div className="flex flex-col">
                          <div className="flex flex-col">
                            <p className="font-bold text-[9px] px-1">
                              Permanent Address
                            </p>
                            <div className="flex gap-1 p-1 border-black border-b-1">
                              <p className="text-[8px]">No./Street</p>
                              <EDFTextField
                                value={`${user?.permanentAddress.houseNumber} ${user?.permanentAddress.street} ${user?.permanentAddress.village}`}
                              />
                            </div>
                          </div>
                          <div className="flex gap-1 p-1 border-black border-b-1">
                            <p className="text-[8px]">
                              Brgy./Town/Munincipality
                            </p>
                            <EDFTextField
                              value={`${user?.permanentAddress.barangay}`}
                            />
                          </div>
                          <div className="flex gap-1 p-1 border-black border-b-1">
                            <p className="text-[8px]">City/Province</p>
                            <EDFTextField
                              value={`${user?.permanentAddress.cityOrTown} ${user?.permanentAddress.province}`}
                            />
                          </div>
                        </div>
                        <div className="flex">
                          <div className="flex flex-col w-6/12 border-black border-r-1">
                            <div className="flex p-1 border-black border-b-1">
                              <p className="text-[8px] w-28">Telephone No.</p>
                              <EDFTextField value={""} />
                            </div>
                            <div className="flex p-1">
                              <p className="text-[8px] w-28">Cell phone No.</p>
                              <EDFTextField value={user?.contactNumber} />
                            </div>
                          </div>
                          <div className="flex w-6/12">
                            <div className="flex flex-col items-center px-1 border-black border-r-1">
                              <p className="text-[8px]">Email Address</p>
                              <EDFTextAreaField value={user?.email} />
                            </div>
                            <div className="flex flex-col items-center px-1">
                              <p className="text-[8px]">Zip Code</p>
                              <EDFTextField
                                value={user?.permanentAddress.zipCode}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 px-2 py-1">
                      <div>
                        <p className="font-bold text-[10px]">
                          1. DESIGNATION OF BENEFICIARIES:
                        </p>
                      </div>
                      <div className="ml-4">
                        <ul className="space-y-1 list-disc list-inside text-[9px]">
                          <li>
                            The <span className="font-bold">PRIMARY (P) </span>
                            beneficiary receives the death benefit should the
                            insured individual die ahead of him. A PRIMARY
                            beneficiary may be designated as REVOCABLE or
                            IRREVOCABLE beneficiary
                          </li>
                          <li>
                            If the beneficiary designation is
                            <span className="font-bold"> IRREVOCABLE (I) </span>
                            , the insured individual cannot change the
                            beneficiary nor exercise any right under the policy
                            without the consent of the irrevocably designated
                            beneficiary.
                          </li>
                          <li>
                            If the primary beneficiary is designated as
                            <span className="font-bold"> REVOCABLE (R) </span>,
                            the insured individual may exercise all his rights
                            under the policy without the consent of the
                            revocably designated beneficiary.
                          </li>
                          <li>
                            The{" "}
                            <span className="font-bold">CONTINGENT (C) </span>
                            beneficiary receives the death benefit should all
                            the Primary beneficiaries die before the insured
                            individual. A Contingent beneficiary designation is
                            considered as revocable
                          </li>
                          <li>
                            If the insured individual fails to indicate the
                            designation of his/her beneficiaries, default
                            designation will be &quot;Primary” and “Revocable”.
                          </li>
                          <li>
                            Unless otherwise stated, the primary beneficiaries
                            shall share equally in the insurance proceeds
                          </li>
                          <li>
                            For minor beneficiaries, the representative of the
                            minor beneficiary must secure and submit a
                            court-approved Affidavit of Legal Guardianship.
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="px-2">
                      <table className="w-full border-collapse border border-black text-[9px]">
                        <thead>
                          <tr>
                            <th className="p-1 bg-gray-100 border border-black">
                              <p className="flex flex-col">
                                Name of Beneficiaries
                                <span className="font-normal">
                                  (Surname, First Name, Middle Initial)
                                </span>
                              </p>
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              Sex
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              <p className="flex flex-col">
                                Designation
                                <span className="font-normal">
                                  (Please read the notes above)
                                </span>
                              </p>
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              Relationship to the Insured
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              <p className="flex flex-col">
                                Birthdate
                                <span className="font-normal">(mmddyy)</span>
                              </p>
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              <p className="flex flex-col">
                                Exact Amount/ Percentage of Sharing
                                <span className="font-normal">(OPTIONAL)</span>
                              </p>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary1?.fullName || ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary1?.designation || ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary1?.relationship ||
                                  ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary1?.dateOfBirth
                                    ? dayjs(
                                        user?.dependentBeneficiary1?.dateOfBirth
                                      ).format("MMMM DD,YYYY")
                                    : ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                          </tr>
                          <tr>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary2?.fullName || ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary2?.designation || ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary2?.relationship ||
                                  ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField
                                value={
                                  user?.dependentBeneficiary2?.dateOfBirth
                                    ? dayjs(
                                        user.dependentBeneficiary2?.dateOfBirth
                                      ).format("MMMM DD,YYYY")
                                    : ""
                                }
                              />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-col gap-2 px-2 py-1 mb-2">
                      <div className="flex flex-col gap-2">
                        <p className="font-bold text-[10px]">
                          2. IF PLAN PROVIDES DEPENDENT&apos;S COVERAGE, PLEASE
                          FILL OUT THE INFORMATION NEEDED BELOW.
                        </p>
                        <p className="font-bold text-[10px]">
                          GROUP INSURANCE WITH DEPENDENT&apos;S COVERAGE
                        </p>
                        <p className="font-bold text-[9px]">*Note:</p>
                      </div>
                      <div className="ml-4">
                        <ul className="space-y-1 list-disc list-inside text-[9px]">
                          <li>
                            If the Plan requires a hierarchy in enrollment of
                            dependents, the highest in the hierarchy is reported
                            as Dependent 1 below, followed by succeeding
                            dependents in the same hierarchy
                          </li>
                          <li>
                            Use additional sheets for other dependents, if
                            necessary.
                          </li>
                          <li>
                            In the absence of TIN, please indicate another
                            identification number of your designated dependent.
                            Any of the following may be used: SSS No., Passport
                            ID No., Driver&apos;s License, Student No., or
                            Member No. (if a member of a
                            union/association/cooperative). Please identify
                            beside the number the type of number indicated.
                            Example 999-999-999 - SSS. No
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 px-2 mb-2">
                      <p className="font-bold text-[10px]">
                        DESIGNATION OF DEPENDENTS:
                      </p>

                      <table className="w-full border-collapse border border-black text-[9px]">
                        <thead>
                          <tr>
                            <th className="p-1 bg-gray-100 border border-black">
                              <p className="flex flex-col">
                                Name of Dependents
                                <span className="font-normal">
                                  Prefix (e.g. Mr., Ms., Others), Given Name,
                                  Surname, Suffix (Jr./Sr.)
                                </span>
                              </p>
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              Tax Identification No. (TIN) or other
                              identification numbers
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              Gender
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              <p className="flex flex-col">
                                Date of Birth
                                <span className="font-normal">
                                  (mm/dd/yyyy)
                                </span>
                              </p>
                            </th>
                            <th className="p-1 bg-gray-100 border border-black">
                              Relation To Insured
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                          </tr>
                          <tr>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                            <td className="px-2 py-1 border border-black">
                              <EDFTextField value={""} />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <p className="font-bold">Page 1 of 2</p>
                </div>
                {/* End of Form Page 1 */}

                <div className="border-1 border-black w-full flex flex-col text-[10px] mt-6">
                  <div className="flex flex-col gap-2 px-2 py-1 mb-2">
                    <div className="flex flex-col gap-2">
                      <p className="font-bold text-[10px]">DECLARATIONS</p>
                      <p className="font-bold text-[10px]">
                        A. DATA PRIVACY STATEMENT
                      </p>
                    </div>
                    <div className="ml-4">
                      <div className="flex flex-col gap-2 space-y-1 text-[9px]">
                        <p>
                          I HEREBY CERTIFY that all the personal data contained
                          herein are true and correct
                        </p>
                        <p>
                          I also understand that as a financial institution,
                          Insular Life is subject to existing and future
                          government regulations. I therefore agree to be bound
                          by all applicable domestic and international laws in
                          relation to any matter including but not limited to
                          the Data Privacy Act.
                        </p>
                        <p>
                          In this connection, I authorize Insular Life to
                          process my personal and sensitive personal information
                          including but not limited to its collection, use,
                          disclosure or destruction. I likewise give my consent
                          to Insular Life to share such information to its
                          subsidiaries, affiliates, agents and any medical
                          information sharing facility of the insurance industry
                          for any legitimate purpose, including but not limited
                          to underwriting and administration of insurance
                          coverage and claims and provision of any products,
                          service or offers.
                        </p>
                        <p>
                          I hold Insular Life free and harmless from any
                          liability that may arise from any collection, use,
                          disclosure, destruction of said information.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 px-2 py-1 mb-5">
                    <p className="font-bold text-[10px]">
                      B. BENEFICIARY DESIGNATION
                    </p>
                    <div className="ml-4">
                      <div className="flex flex-col gap-2 space-y-1 text-[9px]">
                        <p>
                          I understand that in the absence of a designated
                          beneficiary or if there is no surviving designated
                          beneficiary at the time benefits will be paid out,
                          Insular Life will pay to the following classes of
                          beneficiaries, in this order of preference: surviving
                          legitimate spouse; surviving legitimate, legitimated,
                          and legally adopted children; surviving illegitimate
                          children; surviving parents; surviving siblings of the
                          full blood; surviving siblings of the half blood; or
                          estate.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between gap-20 mx-auto mb-5">
                    <div className="flex flex-col">
                      <div className="border-black border-b-1">
                        <EDFTextField value={user?.governmentID} />
                      </div>
                      <div className="flex flex-col items-center justify-center font-bold">
                        <p>Tax Identification Number or</p>
                        <p>SSS No. or GSIS No.</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <div className="relative">
                        <Image
                          alt="e-signature"
                          src={
                            process.env.NODE_ENV === "production"
                              ? `${process.env.NEXT_PUBLIC_LIVE_BACKEND_URL}/${path}`
                              : `http://localhost:5000/${path}`
                          }
                          width={50}
                          className="absolute -top-7 left-14"
                        />
                        <span>____________________________</span>
                      </div>
                      <p>Applicant&apos;s Signature </p>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <div className="border-black border-b-1">
                        <EDFTextField
                          value={dayjs(user?.createdAt).format("MM/DD/YY")}
                        />
                      </div>
                      <p>Date Signed</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 px-2 py-1 mb-2">
                    <div className="ml-4">
                      <div className="flex flex-col gap-2 space-y-1 text-[9px]">
                        <p>
                          MEDICAL INFORMATION DATABASE - In accordance with the
                          Insurance Commission’s Circular Letter No, 2016-54,
                          your medical information will be uploaded to a Medical
                          Information Database accessible to life insurance
                          companies for the purpose of enhancing risk assessment
                          and preventing fraud. Once uploaded, all life
                          insurance companies will only have limited access to
                          your information in order to protect your right to
                          privacy in accordance with law. A copy of Circular
                          Letter No. 2016-54 may be accessed at the Insurance
                          Commission’s website at{" "}
                          <Link
                            href={"https://www.insurance.gov.ph"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            www.insurance.gov.ph
                          </Link>
                          .
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 px-2 py-1 mb-2">
                    <div className="flex flex-col gap-2 space-y-1 text-[9px] ml-4">
                      <p>
                        FRAUD WARNING - It is unlawful for any person to (a)
                        present or cause to be presented any fraudulent claim
                        for the payment of a loss under a contract of insurance,
                        and (b) fraudulently prepare, make or subscribe any
                        writing with intent to present or use the same, or to
                        allow it to be presented in support of any claim. Such
                        acts shall be punishable by a fine not exceeding twice
                        the amount claimed or imprisonment of two (2) years, or
                        both, at the discretion of the court. (Section 251,
                        Insurance Code, as amended.)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center border-black border-y-1">
                    <p className="font-bold">FOR HOME OFFICE USE ONLY</p>
                  </div>
                  <div className="flex items-center justify-between gap-10 py-2 mx-auto">
                    <div className="flex">
                      <p className="w-full">Policy Number</p>
                      <EDFTextField value={user?.policy?.number} />
                    </div>
                    <div className="flex">
                      <p className="w-full">Certificate Number</p>
                      <EDFTextField value={""} />
                    </div>
                    <div className="flex">
                      <p className="w-full">Amount of Coverage</p>
                      <EDFTextField value={""} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <p className="font-bold">Page 2 of 2</p>
                </div>
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button color="primary" onPress={() => printHandler()}>
              Print
            </Button>
          </ModalFooter>
        </>
      </ModalContent>
    </Modal>
  );
};

export default AdminEDFModal;
