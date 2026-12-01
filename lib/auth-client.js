"use client";

import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  fetchOptions: { credentials: "include" },
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        role: { type: "string", defaultValue: "seeker" },
        companyName: { type: "string" },
        plan: { type: "string", defaultValue: "free" },
        planExpiresAt: { type: "date" },
        status: { type: "string", defaultValue: "active" },
        phone: { type: "string" },
        headline: { type: "string" },
        location: { type: "string" },
        skills: { type: "string[]" },
        resumeImage: { type: "string" },
      },
    }),
  ],
});

export const { signIn, signUp, signOut, useSession, getSession, fetchUser, token } = authClient;