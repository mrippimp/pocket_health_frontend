import { FC } from "react";
import { DateValue, DateInput } from "@heroui/react";
import { parseDate } from "@internationalized/date";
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
  value: any;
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
  const { value } = field.state;

  const dateValue = value
    ? typeof value === "string"
      ? parseDate(value)
      : value
    : null;

  return (
    <div className="w-full form-control">
      <DateInput
        label={label}
        value={dateValue || null}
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
