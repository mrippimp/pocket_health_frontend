"use client";

import { useAuth } from "@clerk/nextjs";
import { Button } from "@heroui/react";
import { useState } from "react";

const GenerateToken = () => {
  const [token, setToken] = useState("Empty Token!");
  const { getToken } = useAuth();

  const generateTokenHandler = async () => {
    const tokenGenerated = await getToken();

    if (!tokenGenerated) {
      setToken("Failed to generate token!");
      return;
    }

    setToken(tokenGenerated ?? "Empty Token!");
  };

  return (
    <div className="container h-screen mx-auto">
      <div className="flex flex-col items-center justify-center my-auto h-full">
        <Button onPress={generateTokenHandler}>Generate</Button>
        <span className="border-1 w-2/3 break-words">Token: {token}</span>
      </div>
    </div>
  );
};

export default GenerateToken;
