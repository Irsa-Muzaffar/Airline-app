import React, { useState } from 'react';
import { Container, Form, Button, Modal, Row, Col } from 'react-bootstrap';
import Heading from '../component/Heading';
import Last from '../component/Last';

// --- 1. VISA MODAL COMPONENT ---
// Yeh component Form handle karega jo button click par khulega
function VisaModal({ show, handleClose }) {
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

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label className='fw-semibold'>Email Address</Form.Label>
                                <Form.Control type="email" placeholder="email@example.com" required />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label className='fw-semibold'>Phone Number</Form.Label>
                                <Form.Control type="tel" placeholder="+92 ..." required />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label className='fw-semibold'>Destination Country</Form.Label>
                        <Form.Select required>
                            <option value="">Select Country</option>
                            <option value="saudi-arabia">Saudi Arabia (Umrah/Hajj)</option>
                            <option value="uk">United Kingdom</option>
                            <option value="usa">USA</option>
                            <option value="canada">Canada</option>
                            <option value="uae">UAE</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label className='fw-semibold'>Visa Type</Form.Label>
                        <Form.Select required>
                            <option value="">Select Visa Type</option>
                            <option value="tourist">Tourist Visa</option>
                            <option value="student">Student Visa</option>
                            <option value="business">Business Visa</option>
                            <option value="work">Work Visa</option>
                        </Form.Select>
                    </Form.Group>

                    <div className="d-grid gap-2">
                        <Button variant="primary" size="lg" type="submit" style={{ backgroundColor: '#014A82', border: 'none' }}>
                            Submit Application
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
}

// --- 2. MAIN PAGE COMPONENT ---
export default function UmarahJourney() {
    // State for Modal
    const [showModal, setShowModal] = useState(false);

    const handleOpen = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    // Aapka purana instruction data
    const intructions = [
        {
            head: 'Easy & Fast Umrah Visa Application',
            para: 'Planning your spiritual journey has never been easier. Our team takes care of the entire Umrah visa process from start to finish, ensuring a smooth and stress-free experience. Whether you’re traveling alone or in a group, we make sure everything is handled professionally so you can focus on your pilgrimage. Let us simplify your travel preparations with our reliable Umrah visa service.'
        },
        {
            head: 'Why Choose Us for Your Umrah Visa?',
            para: 'We offer fast processing, affordable pricing, and expert guidance throughout the visa process. With our dedicated support team, you’ll receive clear instructions and assistance at every step. Our simple and secure application process means you don’t have to worry about paperwork or delays. We pride ourselves on building trust through transparency and dependable service.'
        },
        {
            head: 'Types of Umrah Visas',
            para: 'To meet different travel needs, we offer tailored Umrah visa options. You can apply as an individual, or opt for a group visa if traveling with family or a larger group. Group visas allow for easier coordination and quicker processing of multiple applications. No matter the type, we ensure that the process remains smooth and efficient for all travelers.'
        },
        {
            head: 'Visa Processing Time',
            para: 'Most Umrah visas are processed within 5 to 7 working days, depending on document readiness and application volume. Our team works swiftly to reduce wait times and keeps you updated throughout. Group applications may vary slightly depending on group size and documentation. We aim to process every application as quickly as possible without compromising accuracy.'
        },
        {
            head: 'Our Role in Visa Assistance',
            para: 'Even if you already have a visa, we continue to assist by verifying documentation, offering travel tips, and guiding you on mandatory requirements like vaccination or package bookings. Our support ensures that your Umrah journey remains organized and compliant with regulations, reducing any chance of delays or errors during travel.'
        },
        {
            head: 'Secure & Easy Payment Options',
            para: 'To make your visa process even more convenient, we offer secure and simple payment options. You can easily transfer the visa fee using IBFT (Inter Bank Fund Transfer). Once payment is confirmed, we proceed swiftly with your application. Payment confirmations and updates are provided through WhatsApp or email for your convenience.'
        },
    ];

    return (
        <>
            <Heading />

            {/* Hero Section */}
            <div style={{
                position: "relative",
                height: "700px",
                width: "100%",
                backgroundImage: "url('/images/umarahjourney.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: "100%",
                    width: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                }}></div>
                <div style={{
                    position: "relative",
                    zIndex: 1,
                    color: "white",
                    textAlign: "center",
                    paddingTop: "300px",
                }}>
                    <h1 className='text-white'>Plan your UMRAH journey</h1>
                </div>
            </div>

            <h1 className='text-center my-5'>Umrah Visa</h1>

            {/* Visa Requirement Box */}
            <Container className="bg-white shadow-lg p-4" style={{ minHeight: '400px', width: '60%', borderRadius: '15px' }}>
                <div className='d-flex justify-content-center'>
                    <ul className='pt-5' style={{ lineHeight: '2', fontSize: '18px', fontWeight: '600' }}>
                        <li>Valid passport with at least 6 months validity</li>
                        <li>Clear scanned copy of passport’s information page</li>
                        <li>Invitation letter or Umrah package confirmation</li>
                        <li>Valid vaccination certificate (e.g., COVID-19 or meningitis)</li>
                    </ul>
                </div>

                <div className="d-grid gap-2 col-8 mx-auto mt-4">
                    <p className='text-center' style={{ fontSize: '24px', fontWeight: 'bold', color: '#014A82' }}>Starting from 48,800</p>
                    <button
                        className="btn btn-primary"
                        style={{ height: '60px', fontSize: '20px', backgroundColor: '#014A82', }}
                        type="button"
                        onClick={handleOpen}
                    >
                        Apply Today for Free Visa Assistance
                    </button>
                </div>
            </Container>

            {/* Instructions/Info Cards */}
            <Container className="my-5">
                <Row>
                    {intructions.map((item, index) => (
                        <Col lg={12} key={index} className='mb-4 shadow-lg p-0' style={{ borderRadius: "12px", overflow: 'hidden', }}>
                            <h5 className='d-flex align-items-center px-4'
                                style={{
                                    backgroundColor: "#014A82",
                                    color: "white",
                                    height: "60px",
                                    margin: 0
                                }}>{item.head}</h5>
                            <p className='px-4 py-3' style={{ fontSize: '16px', color: '#333' }}>{item.para}</p>
                        </Col>
                    ))}
                </Row>
            </Container>

            <Last />

            {/* Visa Modal Component Call */}
            <VisaModal show={showModal} handleClose={handleClose} />
        </>
    );
}