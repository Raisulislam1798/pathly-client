"use client";

import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ message, type = "success", duration = 4000, action }) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, action }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
    return id;
  }, []);

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      <div className="toast toast-end toast-top z-50" role="status" aria-live="polite">
        {toasts.map(t => (
          <div key={t.id} className={`alert alert-${t.type === "success" ? "success" : "error"} shadow-lg`}>
            <span>{t.message}</span>
            {t.action && (
              <button className="btn btn-sm btn-ghost ml-2" onClick={t.action.onClick}>
                {t.action.label}
              </button>
            )}
            <button className="btn btn-sm btn-ghost ml-2" onClick={() => dismiss(t.id)}>✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}