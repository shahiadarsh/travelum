"use client";

import { useEffect, useState } from "react";
import userAxiosInstance from "@/config/userAxios";

export function useTokenValidation() {
  const [isValidating, setIsValidating] = useState(false);
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      // Only validate if we have a token
      const accessToken = localStorage.getItem("accessToken");
      if (!accessToken) return;

      setIsValidating(true);
      try {
        // This request will trigger the token refresh interceptor if needed
        await userAxiosInstance
          .get("/user/validate-token")
          .catch(async (_error) => {
            // The interceptor will handle token refresh if needed
            // If it fails completely, the user will be logged out
            console.log("Token validation handled by interceptor");
          });
        setIsValid(true);
      } catch (error) {
        console.error("Token validation failed:", error);
        setIsValid(false);
      } finally {
        setIsValidating(false);
      }
    };

    validateToken();
  }, []);

  return { isValidating, isValid };
}
