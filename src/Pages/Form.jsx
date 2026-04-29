import React from 'react';
import { Form, Button, Modal, Row, Col } from 'react-bootstrap';

export default function FormVisa({ show, handleClose }) {
  return (
    <Modal show={show} onHide={handleClose} centered size="md">
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">Visa Inquiry Form</Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label className='fw-semibold'>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your full name" required />
          </Form.Group>

          <Row className="g-3"> {/* 'g-3' adds a standard gutter gap */}
            <Col md={6}>
              <Form.Group controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter name" />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label className='fw-semibold'>Destination Country</Form.Label>
            <Form.Select>
              <option>Select Country</option>
              <option value="saudi-arabia">Saudi Arabia (Umrah/Hajj)</option>
              <option value="uk">United Kingdom</option>
              <option value="usa">USA</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className='fw-semibold'>Visa Type</Form.Label>
            <Form.Select>
              <option>Select Visa Type</option>
              <option value="tourist">Tourist Visa</option>
              <option value="student">Student Visa</option>
              <option value="business">Business Visa</option>
            </Form.Select>
          </Form.Group>

          <div className="d-grid gap-2">
            <Button variant="primary" size="lg" type="submit" style={{ backgroundColor: '#014A82' }}>
              Submit Application
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}