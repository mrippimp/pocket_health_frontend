import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  SignIn,
  UserButton,
} from "@clerk/nextjs";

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
    // icon: "/favicon.ico",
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
            <SignedIn>
              <header className="flex items-center justify-between p-4">
                <h1>Pocket Health</h1>
                <UserButton showName />
              </header>
            </SignedIn>
            <main>
              <SignedOut>
                <SignIn routing="hash" />
              </SignedOut>
              <SignedIn>{children}</SignedIn>
            </main>
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
