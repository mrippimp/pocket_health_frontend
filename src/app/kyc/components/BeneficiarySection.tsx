import { FC } from "react";

import TextField from "@/components/ui/inputs/TextField";
import DateField from "@/components/ui/inputs/DateField";
import SelectField from "@/components/ui/inputs/SelectField";

interface BeneficiarySectionProps {
  Field: any;
}

const designations: any = [
  {
    _id: "primary",
    name: "Primary",
  },
  {
    _id: "revocable",
    name: "Revocable",
  },
  {
    _id: "irrevocable",
    name: "Irrevocable",
  },
  {
    _id: "contingent",
    name: "Contigent",
  },
];

const BeneficiarySection: FC<BeneficiarySectionProps> = ({ Field }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <span className="text-md font-medium col-span-2">
        Dependent Beneficiaries
      </span>

      <span className="text-md font-light col-span-2">Beneficiary 1</span>
      <Field name="dependentBeneficiary1.fullName">
        {(field: any) => (
          <TextField label="Beneficiary Full Name" size="sm" field={field} />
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
            array={designations}
          />
        )}
      </Field>

      <span className="text-md font-light col-span-2">Beneficiary 2</span>
      <Field name="dependentBeneficiary2.fullName">
        {(field: any) => (
          <TextField label="Beneficiary Full Name" size="sm" field={field} />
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
            array={designations}
          />
        )}
      </Field>
    </div>
  );
};

export default BeneficiarySection;
