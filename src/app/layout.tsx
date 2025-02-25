import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";

import LoginIcon from "../components/icons/LoginIcon";
import NavBar from "./components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pocket Health",
  description: "Developed by Pocket Health",
  icons: {
    icon: "/logo/pockethealth_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="light">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <Providers>
            <header className="fixed top-0 left-0 z-50 w-full bg-white shadow-md">
              <div className="flex items-center justify-end gap-5 p-4 mr-2">
                <NavBar />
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
            </header>
            <main className="main-content">{children}</main>
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
