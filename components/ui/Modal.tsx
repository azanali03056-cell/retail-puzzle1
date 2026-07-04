'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className = '' }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', handleEscape);
      return () => {
        document.body.style.overflow = 'unset';
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0D0B08]/[0.72] backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      />

      {/* Modal Content */}
      <div
        className={`
          relative w-full max-w-[560px] max-h-full overflow-auto bg-[#FDFAF6] 
          rounded-[20px] shadow-2xl flex flex-col
          ${className}
        `}
        style={{ animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes scaleUp {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}} />
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#DDD4C4] shrink-0">
          <div className="font-[family-name:var(--font-display)] font-semibold text-[24px] text-[#0D0B08]">
            {title}
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-[#6B5E4E] hover:text-[#0D0B08] transition-colors rounded-full hover:bg-[#EFE9DE]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto font-[family-name:var(--font-body)] text-[#1A1510]">
          {children}
        </div>
      </div>
    </div>
  );

  // Use portal if document is available
  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  return null;
}
