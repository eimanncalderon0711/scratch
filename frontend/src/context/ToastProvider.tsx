import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";

/* =======================
   Types
======================= */

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
}

interface ToastContextType {
  addToast: (
    message: string,
    type?: ToastType,
    duration?: number
  ) => void;
}

interface ToastProviderProps {
  children: ReactNode;
}

/* =======================
   Constants
======================= */

const DEFAULT_DURATION = 3000;

const ALERT_STYLES: Record<ToastType, string> = {
  success: "alert-success",
  error: "alert-error",
  warning: "alert-warning",
  info: "alert-info",
};

/* =======================
   Context
======================= */

const ToastContext = createContext<ToastContextType | undefined>(undefined);

/* =======================
   Provider
======================= */

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  /* Remove toast */
  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* Add toast */
  const addToast = useCallback(
    (
      message: string,
      type: ToastType = "info",
      duration: number = DEFAULT_DURATION
    ) => {
      const id = Date.now();

      const newToast: Toast = { id, message, type, duration };

      setToasts((prev) => [...prev, newToast]);

      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  /* Memoized context value */
  const value = useMemo(() => ({ addToast }), [addToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Toast Container */}
      <div className="toast toast-top toast-end z-50">
        {toasts.map(({ id, message, type }) => (
          <div key={id} className={`alert ${ALERT_STYLES[type]}`}>
            <span>{message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/* =======================
   Hook
======================= */

export function useToast(): ToastContextType {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}