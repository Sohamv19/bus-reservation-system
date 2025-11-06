import React, { useEffect } from 'react';
import './SuccessModal.css';

const SuccessModal = ({
  isOpen,
  onClose,
  title = "Success!",
  message,
  autoClose = false,
  autoCloseDuration = 3000,
  buttonText = "Continue"
}) => {

  useEffect(() => {
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseDuration);

      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, autoCloseDuration, onClose]);

  if (!isOpen) return null;

  return (
    <div className="success-modal-overlay" onClick={onClose}>
      <div className="success-modal" onClick={(e) => e.stopPropagation()}>
        <div className="success-checkmark">
          <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
            <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
          </svg>
        </div>

        <h2 className="success-title">{title}</h2>
        <p className="success-message">{message}</p>

        <button className="success-button" onClick={onClose}>
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
