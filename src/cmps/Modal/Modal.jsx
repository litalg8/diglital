
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function Modal({ modalContent, closeModal }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!modalContent) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    modalRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [modalContent]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusableElements = modalRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements?.length) {
        event.preventDefault();
        modalRef.current?.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  };

  if (!modalContent) return null;

  return createPortal(
    <div className="modal-overlay flex justify-center align-center" onClick={closeModal}>
      <div
        ref={modalRef}
        className="modal-dialog "
        role="dialog"
        aria-modal="true"
        aria-label="Dialog"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          className="close-modal-btn flex align-center justify-center"
          aria-label="Close dialog"
          onClick={closeModal}
        >
          &times;
        </button>

        {modalContent}
      </div>
    </div>,
    document.body
  );
}

export default Modal;
