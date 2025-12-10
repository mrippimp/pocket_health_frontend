import { FC } from "react";
import { NumberInput } from "@heroui/react";

interface TextFieldProps {
  label: string;
  size: "sm" | "md" | "lg";
  isRequired?: boolean;
  isDisabled?: boolean;
  field: Field;
  hideStepper?: boolean;
}

interface Field {
  name: string;
  handleChange: (value: number) => void;
  state: State;
}

interface State {
  value: number;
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
  hideStepper,
}) => {
  return (
    <div className="w-full mt-2 form-control">
      <NumberInput
        hideStepper={hideStepper}
        type="number"
        label={label}
        value={field.state.value}
        onChange={(value) => field.handleChange(Number(value))}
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
