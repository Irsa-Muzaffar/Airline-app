import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/esm/Row';
import { Col, Form, Button } from 'react-bootstrap';

export default function Last() {
    return (
        <>
            <Container fluid style={{ backgroundColor: '#014A82', color: 'white', marginTop: '20px' }}>
                {/* Responsive alignment: text-center for mobile, text-md-start for desktop */}
                <Row className='py-5 px-3 px-md-5 align-items-center'>
                    <Col xs={12} md={6} className="text-center text-md-start mb-4 mb-md-0">
                        <h4>Subscribe to our newsletter</h4>
                        <small>Stay up to date</small>
                    </Col>

                    <Col xs={12} md={6}>
                        <Form>
                            {/* Mobile par stack hoga, Desktop (md) par side-by-side (d-md-flex) */}
                            <Row className='py-5 px-3 px-md-5 align-items-center'>
                                {/* Text column chota kar dein */}
                        
                                {/* Form column bara kar dein (lg={8}) */}
                                <Col xs={12} lg={8}>
                                   <Form.Label className='text-white'>Email</Form.Label>
                                    <Form className='text-end'>
                                        
                                        <Form.Group className="d-block d-md-flex gap-2" controlId="formBasicEmail">
                                         
                                            <Form.Control
                                                type="email"
                                                className='py-2 mb-2 mb-md-0 w-100'
                                                placeholder="Enter email"
                                                style={{ flex: 1 }}
                                            />
                                            <Button variant="primary" className="px-5">
                                                Subscribe
                                            </Button>
                                        </Form.Group>
                                    </Form>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </Container>

            <Container fluid style={{ backgroundColor: '#01699aff', color: 'white' }}>
                {/* Footer responsive: Mobile par center, Desktop par justify */}
                <Row className='py-4 px-3 px-md-5 d-flex flex-column flex-md-row align-items-center justify-content-between text-center text-md-start'>
                    <Col xs={12} md="auto" className="mb-3 mb-md-0">
                        <img src="/images/logo1.png" alt="Logo" style={{ maxHeight: '40px' }} />
                    </Col>

                    <Col xs={12} md="auto" className="mb-3 mb-md-0">
                        <small>Copyright © 2025 Voyanta</small>
                    </Col>

                    <Col xs={12} md="auto" className="text-center text-md-end">
                        <h6 className='mb-2'>Follow us</h6>
                        <img src="/images/social apps.png" alt="Socials" style={{ maxHeight: '30px' }} />
                    </Col>
                </Row>
            </Container>
        </>
    )
}