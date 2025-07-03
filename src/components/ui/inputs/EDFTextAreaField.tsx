import { FC } from "react";

interface EDFTextAreaFieldProps {
  value?: any;
  rows?: number;
}

const EDFTextAreaField: FC<EDFTextAreaFieldProps> = ({ value }) => {
  return (
    <>
      <textarea
        className="w-full bg-slate-100 text-[8px] resize-none"
        defaultValue={value}
        readOnly
      />
    </>
  );
};

export default EDFTextAreaField;
