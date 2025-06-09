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
  selectedKey?: string[];
  field: Field;
}

interface Field {
  name: string;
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
  selectedKey,
  isRequired,
  isDisabled,
}) => {
  return (
    <div className="w-full form-control">
      <Select
        className={`w-full select select-bordered select-${size}`}
        label={label}
        placeholder={placeholder}
        defaultSelectedKeys={selectedKey}
        onChange={(e) => field.handleChange(e.target.value)}
        isRequired={isRequired}
        isDisabled={isDisabled}
      >
        {array?.map((arr: any) => (
          <SelectItem key={arr._id}>{arr.name}</SelectItem>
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
