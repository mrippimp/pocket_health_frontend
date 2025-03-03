import { FC } from "react";
import { Select, SelectItem } from "@heroui/react";
import { Updater } from "@tanstack/react-form";

interface SelectFieldProps {
  label: string;
  placeholder: string;
  size: "sm" | "md" | "lg";
  isRequired?: boolean;
  isDisabled?: boolean;
  array: string[];
  field: Field;
}

interface Field {
  name: string;
  // handleChange: (value: string) => void;
  handleChange: (updater: Updater<string>) => void;
  state: State;
}

interface State {
  value: string;
  meta: Meta;
}

interface Meta {
  errors: undefined[];
}

const SelectField: FC<SelectFieldProps> = ({
  field,
  label,
  placeholder,
  size,
  array,
  isRequired,
  isDisabled,
}) => {
  return (
    <div className="w-full mt-4 form-control">
      <Select
        className={`w-full select select-bordered select-${size}`}
        label={label}
        placeholder={placeholder}
        onChange={(e) => field.handleChange(e.target.value)}
        isRequired={isRequired}
        isDisabled={isDisabled}
      >
        {array.map((arr) => (
          <SelectItem key={arr}>{arr}</SelectItem>
        ))}
      </Select>
      {field.state.meta.errors && (
        <span className="mt-2 text-xs italic font-light text-red-500">
          {field.state.meta.errors}
        </span>
      )}
    </div>
  );
};

export default SelectField;
