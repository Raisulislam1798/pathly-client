"use client";

import { ModalProvider } from "@/components/ui/Modal";
import { ToastProvider } from "@/components/ui/ToastProvider";

export function Providers({ children }) {
  return (
    <ModalProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </ModalProvider>
  );
}