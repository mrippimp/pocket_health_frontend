import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";

interface TermsAndConditionsModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const TermsAndConditionsModal: FC<TermsAndConditionsModalProps> = ({
  isOpen,
  onOpenChange,
}) => {
  return (
    <Modal
      isDismissable={true}
      isKeyboardDismissDisabled={true}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      scrollBehavior="inside"
      size="4xl"
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              Haraya Terms & Conditions
            </ModalHeader>
            <ModalBody>
              <span className="font-bold text-sm">
                Terms and Conditions and End-User License Agreement for HARAYA
                GENERAL INSURANCE AGENCY INC. Website and Mobile Application
              </span>
              <p className="text-sm">
                “POCKETLABS SOLUTIONS INC. (“Pocketlabs”) is a third-party
                technology service provider and the licensed operator of this
                website and/or mobile application (the “Platform”), developed
                for HARAYA GENERAL INSURANCE AGENCY INC. (“Haraya”), which
                offers insurance and health-related services. These Terms and
                Conditions govern your use of the Platform and form a legally
                binding agreement between you, Pocketlabs, and Haraya.”
              </p>
              <p>
                Pocketlabs owns and operates this website/mobile application,
                while Haraya provides the services. Hereinafter, “we”, “our” and
                “us” refer to Haraya and Pocketlabs, while “you” and “your”
                refer to the customer. Please read the terms as hereafter set
                forth carefully before using our website or any other related
                websites (“Websites”), and the mobile application together with
                its various functionalities (“Application”) (collectively, the
                “Platforms”). By accessing or using the Platforms, you agree to
                abide by these Terms and Conditions and End-User License
                Agreement (“Agreement”), and you warrant that you are at least
                18 years of age or the age of majority in your jurisdiction. If
                you do not agree, you must discontinue use of the Platform
                immediately.
              </p>
              <span className="font-bold text-sm">
                LICENSE GRANT AND OWNERSHIP
              </span>
              <p>
                Haraya and Pocketlabs own all rights, title, and interest to the
                Platforms. We hereby grant you a limited, non-exclusive,
                non-transferable, non-sublicensable, and revocable license to
                use these Platforms. You hereby acknowledge that you are not
                granted with other proprietary rights, title, or licenses, by
                implication, or estoppel, or otherwise, under any patents,
                copyrights and/or other intellectual property rights. Your
                license to use the Platforms is granted by us, and your license
                to any Third-Party Application within the site is granted by the
                Third-Party Application Provider. You may use the Third-Party
                Application at your sole risk. We reserve all rights in these
                Platforms not expressly granted herein.
              </p>
              <span className="font-bold text-sm">USER RESPONSIBILITIES</span>
              <p>
                In case any of the services on the Platforms requires you to
                open an account, you must complete the registration process by
                providing us with current, complete and accurate information as
                prompted by the applicable registration form. You have to enter
                the password and username of your choice. You are entirely
                responsible for maintaining the confidentiality of your password
                and account. Also, you are entirely responsible for any and all
                activities that occur under your account. You agree to promptly
                notify us of any unauthorized use of your account or any other
                breach of security. We shall not be liable for any loss that you
                may incur as a result of someone else using your password or
                account either with or without knowledge. However, you could be
                held liable for losses incurred by us or another party due to
                someone else using your account or password. You may not use
                anyone else’s account at any time, without the permission of the
                account holder.
              </p>
              <span className="font-bold text-sm">
                COLLECTION, USE AND DISCLOSURE OF PERSONAL DATA
              </span>
              <p>
                Haraya and Pocketlabs consider that you agree to the collection
                of any personal data which you voluntarily provided directly on
                this Application or via a third party who has been duly
                authorized by you to disclose your personal data to us after you
                have been notified of the purposes for which the data is
                collected. We respect the privacy of your personal information
                in adherence with the Data Privacy Policy of 2012. This Privacy
                Policy explains how we collect, use, share, and safeguard your
                information when you use our services.
              </p>
              <p>
                We shall seek your consent before collecting any additional
                personal data and before using your personal data for a purpose
                which has not been notified to you (except were permitted or
                authorized by law).
              </p>
              <p>
                We may collect and use your personal data for any or all of the
                following purposes:
              </p>
              <ul className="list-disc pl-10">
                <li>
                  Providing telemedicine services, including online
                  consultations, diagnosis, treatment recommendations, and
                  prescriptions;
                </li>
                <li>
                  Verifying your identity to ensure secure access to medical
                  services and protect against fraudulent activities;
                </li>
                <li>
                  Responding to, handling, and processing queries, appointment
                  requests, feedback, and patient concerns related to our
                  services;
                </li>
                <li>
                  Managing your relationship with us, including follow-up
                  communications, appointment scheduling, and health record
                  updates;
                </li>
                <li>
                  Sending you relevant health-related updates, wellness
                  programs, and information about our services, including
                  reminders and educational materials;
                </li>
                <li>
                  Complying with applicable healthcare regulations, guidelines,
                  and legal requirements, or assisting in law enforcement and
                  investigations conducted by government and regulatory
                  authorities;
                </li>
                <li>
                  Processing insurance claims, health maintenance organization
                  (HMO) transactions, and payment information securely and
                  efficiently;
                </li>
                <li>
                  Transmitting data to authorized third parties, including
                  healthcare professionals, partner hospitals, HMO providers,
                  third-party service providers, and regulatory bodies, ensuring
                  they adhere to strict data protection standards;
                </li>
                <li>
                  Any other incidental business purposes necessary for the
                  seamless provision of telemedicine services and patient care.
                  We may disclose your personal data:
                  <ul className="list-disc pl-10">
                    <li>
                      where such disclosure is required for performing
                      obligations in the course of or in connection with our
                      provision of the products, goods or services requested by
                      you; or
                    </li>
                    <li>
                      to third party service providers, agents and other
                      organizations we have engaged to perform any of the
                      functions listed above for us.
                    </li>
                  </ul>
                </li>
              </ul>
              <p>
                The purposes listed in the above clauses may continue to apply
                even in situations where your relationship with us (for example,
                pursuant to a contract) has been terminated or altered in any
                way, for a reasonable period thereafter (including, where
                applicable, a period to enable us to enforce our rights under
                any contract with you).
              </p>
              <p>
                This Agreement shall be governed, construed, and enforced in
                accordance with the Philippine Laws.
              </p>
              <span className="font-bold text-sm">SERVICES</span>
              <p>
                Our services consist of content, tools, links, and
                recommendations intended to provide you with decision support
                related to insurance and health plans. All information availed
                through your use of this Service is provided for general
                informational and educational purposes. The Services may also
                include preparation of quotes of insurance products, healthcare
                plans, healthcare services, and other data to assist you in your
                decision of the insurance and health plan that best suits you.
                We are not an insurance broker nor do we underwrite any
                insurance policy or health plan made available to you through
                the Services. Any insurance policy premium quotes or ranges
                displayed on the site or through the Services are non-binding.
                The final insurance policy or health plan premium for any policy
                is determined by the underwriting insurance company following
                your approved application. The insurance or health plan products
                offered through the Site are only available in the Philippines.
              </p>
              <p>
                Availing of certain Services may require you to agree to
                additional terms and conditions, or enter into separate
                agreements with us or applicable third-party insurance carriers
                and health plan providers. Any third-party insurance products
                availed through the Site are subject to the terms and conditions
                of the applicable insurance carrier and health provider. In the
                event of a conflict between the Terms of Use and the terms of
                any such other terms, the terms of such other terms will
                control.
              </p>
              <span className="font-bold text-sm">LIMITATION OF LIABILITY</span>
              <p>
                In no case shall Haraya and Pocketlabs be held liable for any
                loss, injury, or any form of damages including without
                limitation, damages for loss of profits, loss of data, business
                interruption, or any other commercial damages or losses, arising
                out of or related to your use or inability to use the Platforms,
                or due to your reliance on the contents of these Platforms,
                however cause, regardless of the basis of liability, and even if
                you have been advised of the possibility of errors or damages.
              </p>
              <span className="font-bold text-sm">INTELLECTUAL PROPERTY</span>
              <p>
                Haraya and Pocketlabs prohibit the use or reproduction of its
                intellectual property or any information contained herein
                without its express written approval. To the extent not contrary
                to applicable law, you are prohibited from causing or permitting
                the reverse engineering disassembly or de-compilation of these
                Platforms. You are further prohibited from using these Platforms
                to provide data processing services to third parties without the
                express written consent of Haraya and Pocketlabs.
              </p>
              <p>
                Unless otherwise specified, these Platforms are for your
                personal and non-commercial use. You may not modify, copy,
                distribute, transmit, display, perform, reproduce, publish,
                license, create derivative works from, transfer, or sell any
                information, software, products or services obtained from these
                Platforms. We will seriously take legal action against anyone
                who will violate this term.
              </p>
              <span className="font-bold text-sm">INDEMNIFICATION</span>
              <p>
                You hereby indemnify to the fullest extent the Company from and
                against any and/or all liabilities, costs, demands, causes of
                action, damages and expenses arising in any way related to your
                breach of any of the provisions of these Terms.
              </p>
              <span className="font-bold text-sm">
                MODIFICATIONS TO THE PLATFORM AND AGREEMENT
              </span>
              <p>
                Haraya and Pocketlabs reserve the right to modify, suspend, or
                discontinue the Platforms at any time without the need to notify
                its users. We may also amend this Agreement, and continued use
                of the Platform constitutes acceptance of the revised terms.
              </p>
              <span className="font-bold text-sm">
                PERMISSION TO GRANT ADDITIONAL DATA
              </span>
              <p>
                By using the Platforms, you grant the Company permission to
                access additional data from your mobile device, including but
                not limited to health data, location data, user device details,
                user views/transaction details and other data related to your
                health and wellness. This data will be used only for analytics
                purposes to provide you with the services offered by these
                Platforms.
              </p>
              <span className="font-bold text-sm">TERMINATION</span>
              <p>
                Haraya and Pocketlabs reserves the right to terminate the Terms
                of Use and your access to all or any part of the Platforms or
                the Services at any time and for any reason without prior notice
                or liability. We reserve the right to change, suspend, or
                discontinue all or any part of the Site or the Service at any
                time without prior notice or liability.
              </p>
              <p>
                We have the right to terminate your license to use this
                Application at any time regardless of the reason. Such
                termination, is without prejudice to the right of Haraya and
                Pocketlabs to enforce any remedy applicable at law in the event
                that Haraya and Pocketlabs discover that your access or use of
                these Platforms is for unlawful or illegitimate purposes, or if
                you fail to comply with any of the material terms or conditions
                of this EULA. In case all your rights under this EULA terminate,
                you agree to cease use of these Platforms.
              </p>
              <span className="font-bold text-sm">
                GOVERNING LAWS AND DISPUTE RESOLUTION
              </span>
              <p>
                All matters relating to the website and these Terms of Service
                and any dispute or claim arising therefrom or related thereto,
                shall be governed by and construed in accordance with the laws
                of the Republic of the Philippines. In the event of any conflict
                between Philippine law and the laws of any other jurisdiction,
                Philippine law shall prevail and apply at all times.
              </p>
              <p>
                Any legal suit, action or proceeding arising out of, or related
                to, these Terms of Service shall be instituted exclusively in
                the appropriate courts of San Juan City, Philippines, although
                we retain the right to bring any suit, action or proceeding
                against you for breach of these Terms of Service in your country
                of residence or any other relevant country. You waive any and
                all objections to the exercise of jurisdiction over you by such
                courts and to venue in such courts.
              </p>
              <p>
                By accessing or using the Platforms, you agree to abide by these
                Terms and Conditions and End-User License Agreement
                (“Agreement”), and you warrant that you are at least 18 years of
                age or the age of majority in your jurisdiction. If you do not
                agree, you must discontinue use of the Platform immediately.
              </p>
              <p>
                I acknowledge that I consent to the collection, use, and
                disclosure of my data by Haraya and Pocketlabs for the purposes
                set out in this notice. Further, I would like to receive
                information about health-related updates and information about
                our services that may be provided by Haraya and Pocketlabs,
                including (but not limited to) offers, promotions, and
                information about new goods and services, via the following
                channels, newsletter or email or text message and phone call.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="primary"
                onPress={() => {
                  onClose();
                }}
              >
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default TermsAndConditionsModal;
