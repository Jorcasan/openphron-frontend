import React from 'react';
import './index.scss';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="oracle-modal">
            <div className="modal-content">
                <span className="close" onClick={onClose}>&times;</span>
                <h1 style={{ color: '#636AE8FF' }}>{title}</h1>
                {children}
            </div>
        </div>
    );
};

export default Modal;
