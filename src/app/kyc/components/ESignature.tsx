import { FC } from "react";

import FileField from "@/components/ui/inputs/FileField";

interface ESignatureProps {
  Field: any;
}

const ESignature: FC<ESignatureProps> = ({ Field }) => {
  return (
    <div className="flex flex-col gap-3">
      <Field name="eSignature">
        {(field: any) => {
          return (
            <FileField
              label="Upload E-Signature. You may use this link to convert your image:"
              labelLink="https://jpg2png.com"
              size="md"
              fileType="image/png"
              errorFilter="PNG"
              field={field}
              isRequired
            />
          );
        }}
      </Field>
    </div>
  );
};

export default ESignature;
