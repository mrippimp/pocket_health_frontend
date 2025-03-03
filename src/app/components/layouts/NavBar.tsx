"use client";

import { FC } from "react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

import LoginIcon from "@/components/icons/LoginIcon";

interface NavBarProps {
  menu: boolean;
}

const NavBar: FC<NavBarProps> = ({ menu }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="flex items-center justify-end gap-5 p-4 mr-2">
        {menu && (
          <>
            <button
              onClick={() => scrollToSection("message-corner")}
              className="text-sm"
            >
              Message Corner
            </button>
            <button
              onClick={() => scrollToSection("featured-video")}
              className="text-sm"
            >
              Featured Video
            </button>
            <button
              onClick={() => scrollToSection("featured-content")}
              className="text-sm"
            >
              Featured Content
            </button>
            <button onClick={() => scrollToSection("faq")} className="text-sm">
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("quick-links")}
              className="text-sm"
            >
              Quick Links
            </button>
          </>
        )}
        <SignedOut>
          <SignInButton mode="modal">
            <div className="flex items-center justify-center gap-2 text-sm cursor-pointer">
              Login
              <LoginIcon className="w-6" />
            </div>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton showName />
        </SignedIn>
      </div>
    </div>
  );
};

export default NavBar;
