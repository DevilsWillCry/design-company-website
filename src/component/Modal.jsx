import { XMarkIcon } from "@heroicons/react/24/solid";
function Modal({ className, isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className={`relative w-1/2 h-auto p-10 bg-cream-warm ${className}`}>
        <button onClick={onClose} className="absolute top-2 right-2 text-black">
          <XMarkIcon className="w-10 h-10 text-cream-warm bg-red-500 rounded-xl hover:bg-red-300 cursor-pointer transition-all duration-300" />
        </button>

        {children}
      </div>
    </div>
  );
}

export default Modal;
