import { Link, useDisclosure } from "@heroui/react";

import TAndCCheckBox from "@/components/ui/checkboxes/TAndCCheckBox";
import TermsAndConditionsModal from "./TermsAndConditionsModal";

const TermsAndConditions = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const openModalHandler = () => {
    onOpen();
  };

  return (
    <>
      <TermsAndConditionsModal isOpen={isOpen} onOpenChange={onOpenChange} />
      <div className="grid grid-cols-2 gap-4">
        <div className="flex gap-1">
          <TAndCCheckBox label="I agree to the" size="sm" isRequired />
          <Link
            className="cursor-pointer"
            onPress={() => openModalHandler()}
            size="sm"
            underline="always"
          >
            Terms & Conditions and Privacy Policy.
          </Link>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;
