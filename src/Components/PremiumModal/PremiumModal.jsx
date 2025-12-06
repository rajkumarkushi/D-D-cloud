import React from "react";
import { Modal, Button } from "react-bootstrap";
import "./PremiumModal.css";

const PremiumModal = ({ show, onClose, title, description, points, icon }) => {
  return (
    <Modal show={show} onHide={onClose} centered dialogClassName="premium-modal">
      <div className="modal-header-gradient">
        <div className="modal-icon">{icon}</div>
        <h3 className="modal-title-premium">{title}</h3>
      </div>

      <Modal.Body>
        <p className="modal-desc">{description}</p>

        <ul className="modal-points">
          {points.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </Modal.Body>

      <Modal.Footer>
        <Button className="cta-btn">Get Service</Button>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PremiumModal;
