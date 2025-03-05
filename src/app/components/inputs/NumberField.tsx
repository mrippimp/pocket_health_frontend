import { FC } from "react";
import { Input } from "@heroui/react";

interface TextFieldProps {
  label: string;
  size: "sm" | "md" | "lg";
  isRequired?: boolean;
  isDisabled?: boolean;
  field: Field;
}

interface Field {
  name: string;
  handleChange: (value: number) => void;
  state: State;
}

interface State {
  value: string;
  meta: Meta;
}

interface Meta {
  errors: undefined[];
}

const TextField: FC<TextFieldProps> = ({
  field,
  label,
  size,
  isRequired,
  isDisabled,
}) => {
  return (
    <div className="w-full mt-2 form-control">
      <Input
        type="number"
        label={label}
        value={field.state.value}
        onChange={(e) => field.handleChange(Number(e.target.value))}
        isRequired={isRequired}
        isDisabled={isDisabled}
        size={size}
      />
      {field.state.meta.errors && (
        <span className="mt-2 text-xs italic font-light text-red-500">
          {field.state.meta.errors}
        </span>
      )}
    </div>
  );
};

export default TextField;
