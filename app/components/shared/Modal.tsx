"use client";

import React, { useRef, useEffect } from "react";
import CloseIcon from "../icons/ClockIcon";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-md"
        aria-hidden="true"
      ></div>

      <div
        ref={modalRef}
        className="relative bg-white-250 rounded-[45px] shadow-2xl p-6 lg:p-8  w-fit border-[0.6px] border-blue-350 transform transition-all scale-100 opacity-100"
      >
        <button
          onClick={onClose}
          className="absolute top-4 cursor-pointer right-4 text-gray-500 hover:text-gray-700"
          aria-label="Close modal"
        >
          <CloseIcon />
        </button>

        {children}
      </div>
    </div>
  );
};

export default Modal;
