import React from "react";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

function ViewFaqModal({ isOpen, onClose, faq }) {
  if (!faq) return null;

  return (
    <Modal isOpen={isOpen} toggle={onClose} className="modal-dialog-centered modal-lg">
      <ModalHeader toggle={onClose}>FAQ Details</ModalHeader>
      <ModalBody>
        <div className="mb-3">
          <h5 className="text-primary">Question:</h5>
          <p className="mb-4">{faq.questions}</p>
          
          <h5 className="text-primary">Answer:</h5>
          <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
        </div>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" onClick={onClose}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
}

export default ViewFaqModal;