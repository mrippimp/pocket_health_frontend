import { FC, useState } from "react";
import { Input } from "@heroui/react";

interface FileFieldProps {
  label: string;
  size: "sm" | "md" | "lg";
  fileType?: string;
  errorFilter?: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  field: Field;
}

interface Field {
  name: string;
  handleChange: any;
  state: State;
}

interface State {
  value: string;
  meta: Meta;
}

interface Meta {
  errors: undefined[] | string;
}

const FileField: FC<FileFieldProps> = ({
  field,
  label,
  size,
  fileType,
  errorFilter,
  isRequired,
  isDisabled,
}) => {
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="w-full form-control flex flex-col gap-2">
      <span className="text-md font-medium col-span-2">
        {label}
        <span className="text-red-600 font-light">
          {isRequired ? " *" : ""}
        </span>
      </span>
      <Input
        type="file"
        className="w-2/4"
        onChange={(e: any) => {
          const file = e.target.files[0];

          if (file && file.type !== fileType) {
            setError(`Only ${errorFilter} files are allowed.`);

            e.target.value = null; // Reset the input

            return;
          }

          setError(null);

          field.handleChange(file);
        }}
        size={size}
        isDisabled={isDisabled}
        isRequired={isRequired}
      />
      {field.state.meta.errors && (
        <span className="mt-2 text-xs italic font-light text-red-500">
          {error}
        </span>
      )}
    </div>
  );
};

export default FileField;
