import { FC } from "react";

import TextField from "@/app/components/inputs/TextField";
import DateField from "@/app/components/inputs/DateField";
import SelectField from "@/app/components/inputs/SelectField";

interface BeneficiarySectionProps {
  Field: any;
}

const BeneficiarySection: FC<BeneficiarySectionProps> = ({ Field }) => {
  return (
    <>
      <span className="text-md font-medium ml-2 col-span-2">
        Dependent Beneficiaries
      </span>
      <div className="flex flex-col">
        <span className="text-md font-light ml-2 row-span-2">
          Beneficiary 1
        </span>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Field name="dependentBeneficiary1.fullName">
            {(field: any) => (
              <TextField
                label="Beneficiary Full Name"
                size="sm"
                field={field}
              />
            )}
          </Field>
          <Field name="dependentBeneficiary1.dateOfBirth">
            {(field: any) => (
              <DateField label="Date of Birth" size="md" field={field} />
            )}
          </Field>
          <Field name="dependentBeneficiary1.relationship">
            {(field: any) => (
              <TextField label="Relationship" size="sm" field={field} />
            )}
          </Field>
          <Field name="dependentBeneficiary1.designation">
            {(field: any) => (
              <SelectField
                label="Designation"
                placeholder="Select a Designation"
                size="md"
                field={field}
                array={["Primary", "Revocable", "Irrevocable", "Contigent"]}
              />
            )}
          </Field>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-md font-light ml-2 row-span-2">
          Beneficiary 2
        </span>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Field name="dependentBeneficiary2.fullName">
            {(field: any) => (
              <TextField
                label="Beneficiary Full Name"
                size="sm"
                field={field}
              />
            )}
          </Field>
          <Field name="dependentBeneficiary2.dateOfBirth">
            {(field: any) => (
              <DateField label="Date of Birth" size="md" field={field} />
            )}
          </Field>
          <Field name="dependentBeneficiary2.relationship">
            {(field: any) => (
              <TextField label="Relationship" size="sm" field={field} />
            )}
          </Field>
          <Field name="dependentBeneficiary2.designation">
            {(field: any) => (
              <SelectField
                label="Designation"
                placeholder="Select a Designation"
                size="md"
                field={field}
                array={["Primary", "Revocable", "Irrevocable", "Contigent"]}
              />
            )}
          </Field>
        </div>
      </div>
    </>
  );
};

export default BeneficiarySection;
