"use client";

import { FC } from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  UserButton,
} from "@clerk/nextjs";
import { Drawer, DrawerContent, Image, useDisclosure } from "@heroui/react";

import LoginIcon from "@/components/icons/LoginIcon";
import MenuButton from "@/components/ui/buttons/MenuButton";
import Bar3Icon from "@/components/icons/Bar3Icon";
import Link from "next/link";
import QuickLinks from "@/app/landing-page/components/QuickLinks";

interface NavBarProps {
  menu: boolean;
}

const NavBar: FC<NavBarProps> = ({ menu }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <div className="sticky top-0 z-50 w-full bg-white shadow-md">
        <div
          className="flex items-center justify-between p-2 ml-2 text-sm font-medium cursor-pointer lg:hidden"
          onClick={onOpen}
        >
          <Bar3Icon className="w-6" />
          <div className="relative">
            <Image
              alt="novahealth"
              src="/logo/hi_doc_hub.png"
              radius="none"
              className="object-contain h-7"
            />
          </div>
        </div>
        <div className="items-center justify-between hidden p-4 mx-5 lg:flex">
          <div className="relative">
            <Image
              alt="novahealth"
              src="/logo/hi_doc_hub.png"
              radius="none"
              className="object-contain h-7"
            />
          </div>
          <div className="flex">
            {menu && (
              <>
                <MenuButton label="Message Corner" sectionId="message-corner" />
                <MenuButton label="Featured Video" sectionId="featured-video" />
                <MenuButton label="FAQ" sectionId="faq" />
                <MenuButton label="Quick Links" sectionId="quick-links" />
              </>
            )}
            <SignedOut>
              <SignInButton mode="modal">
                <div className="flex items-center justify-center gap-2 ml-2 text-sm font-medium cursor-pointer">
                  Login
                  <LoginIcon className="w-6 bg-transparent" />
                </div>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton showName />
            </SignedIn>
          </div>
        </div>
      </div>
      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        size="xs"
        placement="left"
        className="bg-[#09C2ED]"
      >
        <DrawerContent>
          {(onClose) => (
            <div
              className={`lg:hidden flex flex-col items-center justify-end p-4 mr-10 gap-7 text-black ${
                menu ? "my-auto" : ""
              }`}
            >
              <SignedOut>
                <SignInButton mode="modal">
                  <button
                    className="flex items-center justify-center gap-2 ml-2 text-sm font-medium cursor-pointer"
                    onClick={onClose}
                  >
                    Login
                    <LoginIcon className="w-6 bg-transparent" />
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton showName />
                <div className="flex flex-col justify-end items-start gap-5 font-medium mt-4">
                  <Link href="https://www.insularlife.com.ph/" target="_blank">
                    My Insurance
                  </Link>
                  <Link href="https://hidoc.ph/app/" target="_blank">
                    Telemedicine
                  </Link>
                  <SignOutButton>Logout</SignOutButton>
                  <QuickLinks />
                </div>
              </SignedIn>
              {menu && (
                <>
                  <MenuButton
                    label="Message Corner"
                    sectionId="message-corner"
                    className="text-black"
                    onClose={onClose}
                  />
                  <MenuButton
                    label="Featured Video"
                    sectionId="featured-video"
                    className="text-black"
                    onClose={onClose}
                  />
                  <MenuButton
                    label="FAQ"
                    sectionId="faq"
                    className="text-black"
                    onClose={onClose}
                  />
                  <MenuButton
                    label="Quick Links"
                    sectionId="quick-links"
                    className="text-black"
                    onClose={onClose}
                  />
                </>
              )}
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default NavBar;
