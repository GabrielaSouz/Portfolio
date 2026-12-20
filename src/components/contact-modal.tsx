"use client"

import { CheckCircle, XCircle, X } from "lucide-react"

type ModalType = "success" | "error"

interface ContactModalProps {
  isOpen: boolean
  type: ModalType
  message?: string
  onClose: () => void
}

export function ContactModal({ isOpen, type, message, onClose }: ContactModalProps) {
  if (!isOpen) return null

  const isSuccess = type === "success"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-6">
      <div className="relative w-full max-w-md bg-white p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 transition hover:text-gray-600"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
            isSuccess ? "bg-[#E9E2F2]" : "bg-[#FEE2E2]"
          }`}>
            {isSuccess ? (
              <CheckCircle size={32} className="text-[#8875B2]" />
            ) : (
              <XCircle size={32} className="text-red-500" />
            )}
          </div>

          <h3 className="text-2xl font-semibold text-[#25232A]">
            {isSuccess ? "Message Sent!" : "Error"}
          </h3>

          <p className="mt-3 text-sm text-[#716C76]">
            {message || (isSuccess 
              ? "Thank you for reaching out! I'll get back to you as soon as possible."
              : "Something went wrong. Please try again or contact me directly via email."
            )}
          </p>

          <button
            onClick={onClose}
            className={`mt-6 w-full px-6 py-3 text-xs font-semibold tracking-wider text-white transition ${
              isSuccess 
                ? "bg-[#8875B2] hover:bg-[#A894D4]" 
                : "bg-[#25232A] hover:bg-[#8875B2]"
            }`}
          >
            {isSuccess ? "Close" : "Try Again"}
          </button>
        </div>
      </div>
    </div>
  )
}
