import { FC } from "react";

import TextField from "@/components/ui/inputs/TextField";
import DateField from "@/components/ui/inputs/DateField";
import SelectField from "@/components/ui/inputs/SelectField";

interface PersonalInfoProps {
  Field: any;
}

const gender: any = [
  {
    _id: "male",
    name: "Male",
  },
  {
    _id: "female",
    name: "Female",
  },
];

const civilStatus: any = [
  {
    _id: "single",
    name: "Single",
  },
  {
    _id: "married",
    name: "Married",
  },
  {
    _id: "widowed",
    name: "Widowed",
  },
  {
    _id: "annulled",
    name: "Annulled",
  },
  {
    _id: "legally-separated",
    name: "Legally Separated",
  },
];

const PersonalInfo: FC<PersonalInfoProps> = ({ Field }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <span className="col-span-2 font-medium text-md">
        Personal Information
      </span>
      <Field name="firstName">
        {(field: any) => (
          <TextField
            label="First Name"
            size="md"
            field={field}
            isRequired
            isDisabled
          />
        )}
      </Field>

      <Field name="middleName">
        {(field: any) => (
          <TextField label="Middle Name" size="md" field={field} />
        )}
      </Field>

      <Field name="lastName">
        {(field: any) => (
          <TextField
            label="Last Name"
            size="md"
            field={field}
            isRequired
            isDisabled
          />
        )}
      </Field>

      <Field name="dateOfBirth">
        {(field: any) => (
          <DateField label="Date of Birth" size="md" field={field} isRequired />
        )}
      </Field>

      <Field name="gender">
        {(field: any) => (
          <SelectField
            label="Gender"
            placeholder="Select your Gender"
            size="md"
            field={field}
            isRequired
            array={gender}
          />
        )}
      </Field>

      <Field name="civilStatus">
        {(field: any) => (
          <SelectField
            label="Civil Status"
            placeholder="Select your Civil Status"
            size="md"
            field={field}
            isRequired
            array={civilStatus}
          />
        )}
      </Field>

      <Field name="governmentID">
        {(field: any) => (
          <TextField
            label="TIN / SSS / GSIS"
            size="md"
            field={field}
            isRequired
          />
        )}
      </Field>

      <Field name="email">
        {(field: any) => (
          <TextField
            label="Email Address"
            size="md"
            field={field}
            isRequired
            isDisabled
          />
        )}
      </Field>

      <Field name="contactNumber">
        {(field: any) => (
          <TextField
            label="Contact Number"
            size="md"
            field={field}
            isRequired
          />
        )}
      </Field>
    </div>
  );
};

export default PersonalInfo;
