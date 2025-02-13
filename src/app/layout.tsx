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
import Image from "next/image";
import Link from "next/link";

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
    icon: "/pockethealth_logo.png",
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
            <header className="flex items-center justify-between p-4 mx-10">
              <Link href="/">
                <Image
                  src="/pockethealth_logo.png"
                  alt="pocket health"
                  width={120}
                  height={120}
                />
              </Link>
              <div>
                <SignedOut>
                  <SignInButton mode="modal">Login</SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton showName />
                </SignedIn>
              </div>
            </header>
            <main className="p-4 mx-10">{children}</main>
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
