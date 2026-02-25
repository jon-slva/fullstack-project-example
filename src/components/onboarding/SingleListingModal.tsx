import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface SingleListingModalProps<T> {
  isOpen: boolean;
  onCancel: () => void;
  onProceed: () => void;
  pendingItem: T | null;
  setSelectedItems: React.Dispatch<React.SetStateAction<T[]>>;
  itemTitle: string;
  title?: string;
  message?: ReactNode;
}

export const SingleListingModal = <T,>({
  isOpen,
  onCancel,
  onProceed,
  pendingItem,
  setSelectedItems,
  itemTitle,
  title = 'Create Single Listing?',
  message,
}: SingleListingModalProps<T>) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Prevent body scroll when modal is open
    if (isOpen && typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      // Re-enable body scroll when modal unmounts
      if (typeof document !== 'undefined') {
        document.body.style.overflow = 'unset';
      }
    };
  }, [isOpen]);

  const handleClose = (action: 'cancel' | 'proceed') => {
    setIsClosing(true);

    // Set the state BEFORE the animation starts if proceeding
    if (action === 'proceed' && pendingItem) {
      setSelectedItems([pendingItem]);
    }

    // Wait for animation to complete before actually closing
    setTimeout(() => {
      setIsClosing(false);
      // Re-enable body scroll
      if (typeof document !== 'undefined') {
        document.body.style.overflow = 'unset';
      }

      if (action === 'proceed') {
        onProceed();
      } else {
        onCancel();
      }
    }, 200);
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity duration-200 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`bg-white rounded-[10px] p-8 w-[400px] mx-4 flex flex-col gap-6 shadow-xl transition-all duration-200 ${
          isClosing
            ? 'opacity-0 scale-95'
            : 'opacity-100 scale-100 animate-in fade-in zoom-in-95 duration-200'
        }`}
      >
        {/* Title */}
        <h3 className="text-[#1565C0] text-2xl font-medium font-['Roboto'] text-center">
          {title}
        </h3>

        {/* Message */}
        <p className="text-gray-700 text-base font-normal font-['Roboto'] text-center leading-tight tracking-tight">
          {message || (
            <>
              You&apos;ve chosen to create a listing draft for{' '}
              <span className="font-medium">{itemTitle}</span>. This will
              replace any currently selected roles. Would you like to continue?
            </>
          )}
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            className="flex-1 px-6 py-2 bg-white text-gray-700 rounded-[40px] outline outline-neutral-500 outline-offset-[-1px] hover:bg-gray-50 transition-colors duration-150"
            onClick={() => handleClose('cancel')}
          >
            Cancel
          </button>
          <button
            className="flex-1 px-6 py-2 bg-[#AF52DE] hover:bg-[#9842C5] active:bg-[#7D2FA8] text-white rounded-[40px] transition-colors duration-150"
            onClick={() => handleClose('proceed')}
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  );
};
