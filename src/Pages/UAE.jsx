import React, { useState } from 'react'
import Heading from '../component/Heading'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Form, Button, Modal } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import Last from '../component/Last';

// --- 1. VISA MODAL COMPONENT (Isi file ke andar define kiya hai) ---
function VisaModal({ show, handleClose }) {
    return (
        <Modal show={show} onHide={handleClose} centered size="md">
            <Modal.Header closeButton>
                <Modal.Title className="fw-bold">UAE Visa Inquiry</Modal.Title>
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
                        <Form.Control type="text" value="United Arab Emirates (UAE)" disabled />
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label className='fw-semibold'>Visa Type</Form.Label>
                        <Form.Select required>
                            <option value="">Select Visa Type</option>
                            <option value="tourist-30">Tourist Visa (30 Days)</option>
                            <option value="tourist-60">Tourist Visa (60 Days)</option>
                            <option value="transit">Transit Visa</option>
                            <option value="job-seeker">Job Seeker Visa</option>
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
export default function UaeJourney() {
    const navigate = useNavigate();

    // Modal State Logic
    const [showModal, setShowModal] = useState(false);
    const handleOpen = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    const intructions = [
        {
            head: 'Visa Eligibility Assessment',
            para: 'Determining the right type of UAE visa can be confusing given the many options available. Our team thoroughly assesses your personal and professional background, travel purpose, and duration of stay to recommend the most suitable visa category for you.'
        },
        {
            head: 'Document Preparation & Verification',
            para: 'One of the most critical parts of the visa application process is gathering and preparing the required documents. We assist you in compiling all necessary paperwork, such as passports, photographs, and employment letters.'
        },
        {
            head: 'Application Submission',
            para: 'Filling out visa application forms can be complex and time-consuming. Our experienced staff take full responsibility for accurately completing your application forms and submitting them to the relevant UAE authorities.'
        },
        {
            head: 'Medical Test Assistance',
            para: 'For many visa types, especially work and residence visas, undergoing a medical fitness test is mandatory. We help coordinate your medical examinations with authorized clinics and hospitals.'
        },
        {
            head: 'Residency Visa Processing & Emirates ID',
            para: 'After visa approval, several formalities must be completed to finalize your legal status in the UAE. Our team assists with scheduling and completing biometric data collection and Emirates ID application.'
        },
        {
            head: 'Visa Renewal and Extension',
            para: 'Visa expiration can cause serious issues if not addressed in time. We offer comprehensive services for renewing or extending your UAE visa before it expires.'
        },
        {
            head: 'Visa Cancellation & Exit Permits',
            para: 'If you are planning to leave the country permanently or change your status, we manage the cancellation process and exit permits to ensure everything is settled legally.'
        },
    ];

    return (
        <>
            <Heading />

            {/* Hero Section */}
            <div
                style={{
                    position: "relative",
                    height: "700px",
                    width: "100%",
                    backgroundImage: "url('/images/uaejourney.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        height: "100%",
                        width: "100%",
                        backgroundColor: "rgba(0, 0, 0, 0.5)",
                    }}
                ></div>
                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        color: "white",
                        textAlign: "center",
                        paddingTop: "300px",
                    }}
                >
                    <h1 className='text-white'>Plan your UAE journey</h1>
                </div>
            </div>

            <h1 className='text-center my-5'>UAE Visa</h1>

            {/* Visa Requirements Container */}
            <Container className="bg-white shadow-lg p-4" style={{ minHeight: '530px', width: '50%', borderRadius: '15px' }}>
                <div className='d-flex justify-content-center'>
                    <ul className='pt-5' style={{ lineHeight: '2', fontSize: '18px', fontWeight: '600' }}>
                        <li>Valid passport with at least 6 months of validity</li>
                        <li>Clear scanned copy of the passport’s information page</li>
                        <li>Recent passport-sized photo with white background</li>
                        <li>Confirmed return flight ticket</li>
                        <li>Hotel booking or sponsor’s accommodation details</li>
                        <li>Filled and submitted visa application form</li>
                        <li>Travel insurance (optional but recommended)</li>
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

            {/* Instructions Cards */}
            <Container className="my-5">
                <Row>
                    {intructions.map((item, index) => (
                        <Col lg={12} key={index} className='mb-4 shadow-lg p-0' style={{ borderRadius: "12px", overflow: 'hidden' }}>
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

            {/* Visa Modal Calling */}
            <VisaModal show={showModal} handleClose={handleClose} />
        </>
    )
}