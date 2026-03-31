import React from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useGlobalContext } from "../../context/useGlobalContext";

export default function Modals({ modalId, title, children }) {
  const { activeModals, closeModal } = useGlobalContext();

  // Check if this modal is active
  const isVisible = activeModals.includes(modalId);

  return (
    <Modal
      show={isVisible}
      onHide={() => closeModal(modalId)}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{children}</Modal.Body>
      <Modal.Footer>
        <Button onClick={() => closeModal(modalId)}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}
