import React from "react";

const DeleteConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Confirm Delete", 
  message = "Are you sure you want to delete this item?",
  confirmButtonText = "Delete",
  cancelButtonText = "Cancel" 
}) => {
  if (!isOpen) return null;
  
  return (
    <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="close" onClick={onClose} style={{ border: "0px" }}>
              <span style={{ fontSize: "20px" }}>&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <p style={{ fontSize: "15px", fontWeight: "500" }}>{message}</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-success" onClick={onClose}>{cancelButtonText}</button>
            <button type="button" className="btn btn-danger" onClick={onConfirm}>{confirmButtonText}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;