import { FC } from "react";
import { DateValue } from "@heroui/react";
import { DateInput } from "@heroui/react";
import { Updater } from "@tanstack/react-form";

interface DateFieldProps {
  label: string;
  size: "sm" | "md" | "lg";
  isRequired?: boolean;
  isDisabled?: boolean;
  field: Field;
}

interface Field {
  name: string;
  handleChange: (updater: Updater<string>) => void;
  // handleChange: (value: string | DateValue | null) => void;
  state: State;
}

interface State {
  value: string | DateValue | null;
  meta: Meta;
}

interface Meta {
  errors: undefined[];
}

const DateField: FC<DateFieldProps> = ({
  field,
  label,
  size,
  isRequired,
  isDisabled,
}) => {
  return (
    <div className="w-full mt-4 form-control">
      <DateInput
        label={label}
        // value={field.state.value}
        onChange={(value: DateValue | null) =>
          field.handleChange(() => (value ? value.toString() : ""))
        }
        isRequired={isRequired}
        isDisabled={isDisabled}
        size={size}
      />
      {/* <DatePicker
        label={label}
        value={field.state.value}
        onChange={(value) => field.handleChange(value)}
        isRequired={isRequired}
        isDisabled={isDisabled}
        size={size}
      /> */}
      {/* <Datepicker
        primaryColor={"blue"}
        value={field.state.value}
        onChange={(value) => field.handleChange(value)}
        asSingle={true}
        useRange={false}
      /> */}
      {field.state.meta.errors && (
        <span className="mt-2 text-xs italic font-light text-red-500">
          {field.state.meta.errors}
        </span>
      )}
    </div>
  );
};

export default DateField;
