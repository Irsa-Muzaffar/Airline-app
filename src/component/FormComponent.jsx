import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function FormComponent() {
  return (
   <Container className="my-5">
  <Row className="justify-content-center mb-4">
    <Col className="text-center">
      <h1>Get in Touch</h1>
      <p>Drop us a message and our team will be happy to respond to you!</p>
    </Col>
  </Row>

<Container>
  <Col lg={8} className='mx-auto'>
  <Form>
    <Row className="mb-3">
      <Col lg={6} md={6} sm={12}>
        <Form.Group>
          <Form.Label className="pk">Email</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>
      </Col>

      <Col lg={6} md={6} sm={12}>
        <Form.Group>
          <Form.Label className="pk">Name</Form.Label>
          <Form.Control type="text" placeholder="Enter name" />
        </Form.Group>
      </Col>
    </Row>

    <Row className="mb-4">
      <Col lg={12}>
        <Form.Group>
          <Form.Label className="pk">Message</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Type your message..." />
        </Form.Group>
      </Col>
    </Row>

    <Row className="justify-content-center">
      <Col lg={8} sm={12}>
        <div className="d-grid">
          <Button variant="primary" size="lg">
            Send Message
          </Button>
        </div>
      </Col>
    </Row>
  </Form>
  </Col>
  </Container>
</Container>
  );
}