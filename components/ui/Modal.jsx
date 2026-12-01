"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modals, setModals] = useState([]);
  const pathname = usePathname();

  useEffect(() => {
    setModals([]);
  }, [pathname]);

  const openModal = (modal) => {
    const id = Date.now() + Math.random();
    setModals(prev => [...prev, { ...modal, id, open: true }]);
    return id;
  };

  const closeModal = (id) => {
    setModals(prev => prev.filter(m => m.id !== id));
  };

  return (
    <ModalContext.Provider value={{ modals, openModal, closeModal }}>
      {children}
      <div className="fixed inset-0 z-50 pointer-events-none">
        {modals.map(m => (
          <Modal key={m.id} {...m} onClose={() => closeModal(m.id)} />
        ))}
      </div>
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}

const sizeClasses = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-full mx-4",
};

export function Modal({ title, children, action, onClose, open, size = "md" }) {
  if (!open) return null;

  const modalContent = (
    <div className="modal modal-open fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="modal-backdrop bg-black/50 fixed inset-0 pointer-events-auto" onClick={onClose} />
      <div className={`modal-box w-full ${sizeClasses[size] || sizeClasses.md} pointer-events-auto relative`}>
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-lg">{title}</h3>
            <button
              className="btn btn-ghost btn-circle btn-sm"
              onClick={onClose}
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        )}
        {children}
        {action && (
          <div className="modal-action mt-6 flex justify-end gap-2">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className={`btn ${action.variant || "btn-primary"}`} onClick={action.onClick}>
              {action.label}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export function LimitModal({ used, limit, plan, onUpgrade, onClose }) {
  const { openModal } = useModal();

  const show = () => openModal({
    title: "Monthly Limit Reached",
    children: (
      <div className="space-y-4">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          </div>
          <h4 className="text-xl font-semibold">You&apos;ve reached your monthly limit</h4>
          <p className="text-base-content/60 mt-2">
            You&apos;ve used <strong>{used}/{limit}</strong> {plan === "free" ? "free" : plan} plan actions this month.
          </p>
          <p className="text-sm text-base-content/50 mt-1">Limits reset on the 1st of every month.</p>
        </div>
        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-base-content/60">Usage this month</span>
            <span className="font-medium">{used}/{limit}</span>
          </div>
          <div className="h-2 bg-base-300 rounded-full overflow-hidden">
            <div className="bg-warning h-full rounded-full transition-all" style={{ width: `${Math.min(100, (used/limit)*100)}%` }}></div>
          </div>
        </div>
      </div>
    ),
    action: { label: "Upgrade Plan", onClick: onUpgrade },
    onClose,
    size: "md",
  });

  return <button onClick={show} className="btn btn-warning btn-sm">Upgrade Plan</button>;
}

export function ConfirmModal({ title, message, onConfirm, onClose, confirmLabel = "Confirm", variant = "primary" }) {
  const { openModal } = useModal();

  const show = () => openModal({
    title,
    children: <p className="text-base-content/70">{message}</p>,
    action: { label: confirmLabel, onClick: onConfirm, variant },
    onClose,
    size: "sm",
  });

  return <button onClick={show} className="btn btn-ghost btn-sm">{confirmLabel}</button>;
}