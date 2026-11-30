"use client";

import { createContext, useContext, useState } from "react";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modals, setModals] = useState([]);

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
      {modals.map(m => (
        <Modal key={m.id} {...m} onClose={() => closeModal(m.id)} />
      ))}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}

function Modal({ title, children, action, onClose, open }) {
  if (!open) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-4">{title}</h3>
        {children}
        <div className="modal-action mt-4">
          {action && (
            <button className="btn btn-primary" onClick={action.onClick}>
              {action.label}
            </button>
          )}
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop" onClick={onClose}>
        <button>close</button>
      </form>
    </div>
  );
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
  });

  return <button onClick={show} className="btn btn-ghost btn-sm">{confirmLabel}</button>;
}