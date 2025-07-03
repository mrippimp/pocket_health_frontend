import { FC } from "react";

interface EDFTextFieldProps {
  value?: any;
}

const EDFTextField: FC<EDFTextFieldProps> = ({ value }) => {
  return (
    <>
      <input
        type="text"
        className="w-full h-3 p-1 bg-slate-100 text-[9px]"
        defaultValue={value}
        readOnly
      />
    </>
  );
};

export default EDFTextField;
