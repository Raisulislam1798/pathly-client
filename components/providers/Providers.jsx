"use client";

import { ModalProvider } from "@/components/ui/Modal";

export function Providers({ children }) {
  return (
    <ModalProvider>
      {children}
    </ModalProvider>
  );
}