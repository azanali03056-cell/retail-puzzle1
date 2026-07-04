'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface ToastProps {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  duration?: number;
  onClose: (id: string) => void;
}

const variantStyles: Record<ToastVariant, { border: string; icon: React.ReactNode }> = {
  success: {
    border: 'border-l-[#2D7A4F]',
    icon: <CheckCircle2 className="text-[#2D7A4F]" size={20} />,
  },
  error: {
    border: 'border-l-[#C43B3B]',
    icon: <AlertCircle className="text-[#C43B3B]" size={20} />,
  },
  info: {
    border: 'border-l-[#C8963A]',
    icon: <Info className="text-[#C8963A]" size={20} />,
  },
  warning: {
    border: 'border-l-[#C8963A]',
    icon: <AlertTriangle className="text-[#C8963A]" size={20} />,
  },
};

const adjustedVariantStyles = variantStyles;

export function Toast({ id, variant, title, description, duration = 5000, onClose }: ToastProps) {
  const [progress, setProgress] = useState(100);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => onClose(id), 300); // Wait for slide out animation
  }, [id, onClose]);

  useEffect(() => {
    const startTime = Date.now();
    let animationFrameId: number;

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);

      if (remaining > 0) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        handleClose();
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animationFrameId);
  }, [duration, handleClose]);

  const { border, icon } = adjustedVariantStyles[variant];

  return (
    <div
      className={`
        relative overflow-hidden w-full max-w-[320px] bg-[#FDFAF6] border border-[#DDD4C4] border-l-4 rounded-[4px] shadow-lg
        transition-all duration-300 transform
        ${isClosing ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'}
        ${border}
      `}
      style={{
        animation: !isClosing ? 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
      }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}} />
      <div className="flex items-start p-4 pr-10">
        <div className="shrink-0 mr-3 mt-0.5">{icon}</div>
        <div className="flex-1">
          <h3 className="font-[family-name:var(--font-heading)] font-semibold text-[14px] text-[#1A1510]">
            {title}
          </h3>
          {description && (
            <p className="mt-1 font-[family-name:var(--font-body)] text-[13px] text-[#6B5E4E]">
              {description}
            </p>
          )}
        </div>
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-[#6B5E4E] hover:text-[#1A1510] transition-colors"
        >
          <X size={16} />
        </button>
      </div>
      <div className="h-[3px] w-full bg-[#EFE9DE] absolute bottom-0 left-0">
        <div
          className="h-full bg-[#0D0B08]"
          style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
        />
      </div>
    </div>
  );
}

// Toast Context & Provider
type ToastMessage = Omit<ToastProps, 'id' | 'onClose'>;

interface ToastContextType {
  toast: (message: ToastMessage) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Omit<ToastProps, 'onClose'>[]>([]);

  const addToast = useCallback((message: ToastMessage) => {
    setToasts((prev) => {
      const newToasts = [...prev, { ...message, id: Math.random().toString(36).substr(2, 9) }];
      // Stack up to 3
      return newToasts.slice(-3);
    });
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <Toast {...t} onClose={removeToast} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
