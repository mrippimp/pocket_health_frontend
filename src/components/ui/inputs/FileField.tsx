import { FC, useEffect, useState } from "react";
import { Input, useDisclosure } from "@heroui/react";
import ErrorModal from "../modals/ErrorModal";

interface FileFieldProps {
  label: string;
  labelLink?: string;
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
  labelLink,
  size,
  fileType,
  errorFilter,
  isRequired,
  isDisabled,
}) => {
  const [error, setError] = useState<string | null>(null);
  const errorModalDisclosure = useDisclosure();

  useEffect(() => {
    if (error) {
      errorModalDisclosure.onOpen();
    }
  }, [error, errorModalDisclosure]);

  return (
    <>
      <ErrorModal
        isOpen={errorModalDisclosure.isOpen}
        onOpenChange={errorModalDisclosure.onOpenChange}
        errorHeader="Error in Uploading E-Signature"
        errorBody="Upload e-signature for your inLife onboarding form.  Use this converter link to convert your jpeg,jpg image to PNG."
        errorLink={labelLink}
        setError={setError}
      />
      <div className="flex flex-col w-full gap-2 form-control">
        <span className="col-span-2 font-medium text-md">
          {label}{" "}
          {labelLink && (
            <a
              className="text-blue-500 underline"
              href={labelLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Converter Link
            </a>
          )}
          <span className="font-light text-red-600">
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
    </>
  );
};

export default FileField;
