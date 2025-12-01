import { AlertTriangle } from "lucide-react";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmColor?: string;
}

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmColor = "#f6616a",
}: ConfirmationModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#1a1a1a] border border-[#671FC7] rounded-lg lg:rounded-[1vw] p-6 lg:p-[1.5vw] max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Icon */}
        <div className="flex justify-center mb-4 lg:mb-[1vw]">
          <div className="w-16 h-16 lg:w-[4vw] lg:h-[4vw] rounded-full bg-[#671FC726] flex items-center justify-center">
            <AlertTriangle 
              className="w-8 h-8 lg:w-[2vw] lg:h-[2vw]" 
              style={{ color: confirmColor }}
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="font-size-24px font-poppins-regular text-white text-center mb-2 lg:mb-[0.5vw]">
          {title}
        </h2>

        {/* Message */}
        <p className="font-size-18px font-poppins-regular text-[#939393] text-center mb-6 lg:mb-[1.5vw]">
          {message}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 lg:gap-[0.8vw]">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 lg:px-[1vw] lg:py-[0.5vw] bg-[#2F2F2F] hover:bg-[#3F3F3F] text-white font-size-18px font-poppins-regular rounded-lg lg:rounded-[0.5vw] transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 lg:px-[1vw] lg:py-[0.5vw] text-white font-size-18px font-poppins-regular rounded-lg lg:rounded-[0.5vw] transition-colors hover:opacity-90"
            style={{ backgroundColor: confirmColor }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;

