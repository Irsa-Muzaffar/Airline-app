import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { Card } from 'react-bootstrap';
import Heading from '../component/Heading';
import FormComponent from '../component/FormComponent';
import Last from '../component/Last';
// import Lalalalal from '../component/Lalalalal';

export default function Contect() {
    return (

        <>

            <Heading />
            <Container className='my-5 text-center'>
                <Row>
                    <h1>
                        Contact Us
                    </h1>
                </Row>
                <Row className='mt-4'>
                    <h3>Have questions or need help? Our team is here to assist you. <br />Get in touch anytime.</h3>
                </Row>


                <Row className='d-flex justify-content-evenly my-5'>
                    <Card className='py-5 px-5 col-md-12 g-5' style={{ backgroundColor: 'lightGrey', width: '290px', height: '270px', borderRadius: '20px', gap: '5px' }}>
                        <div className="d-flex align-items-center justify-content-center gap-2">
                            <img
                                src="/images/visit.png"
                                alt=""
                                style={{
                                    backgroundColor: "white",
                                    borderRadius: "50%",
                                    width: "38px",
                                    height: "38px"
                                }}
                            />
                            <h3 className="mb-0 fw-semibold">Email Uss</h3>
                        </div>
                        <Row>
                            <p>
                                Email us for quick support <br />
                                or inquiries. We’re here to <br />
                                help you.
                            </p>
                        </Row>
                        <Row>
                            <small className='text-center' style={{ fontWeight: '700', color: ' #014A82' }}>info@voyanta.com</small>
                        </Row>

                    </Card>

                    <Card className='py-5 px-5 col-md-12 g-5' style={{ backgroundColor: 'lightGrey', width: '290px', height: '270px', borderRadius: '20px', gap: '5px' }}>
                        <div className="d-flex align-items-center justify-content-center gap-2">
                            <img
                                src="/images/likes.png"
                                alt=""
                                style={{
                                    backgroundColor: "white",
                                    borderRadius: "50%",
                                    width: "38px",
                                    height: "38px"
                                }}
                            />
                            <h3 className="mb-0 fw-semibold">We Care </h3>
                        </div>

                        <Row>
                            <p>
                                We care about your <br />
                                journey, every step of the  <br />
                                way.
                            </p>
                        </Row>


                    </Card>

                    <Card className='py-5 px-5 col-md-12 g-5' style={{ backgroundColor: 'lightGrey', width: '290px', height: '270px', borderRadius: '20px', gap: '5px' }}>
                        <div className="d-flex align-items-center justify-content-center gap-2">
                            <img
                                src="/images/visit.png"
                                alt=""
                                style={{
                                    backgroundColor: "white",
                                    borderRadius: "50%",
                                    width: "38px",
                                    height: "38px"
                                }}
                            />
                            <h3 className="mb-0 fw-semibold">Visit Us</h3>
                        </div>

                        <Row>
                            <p>
                                Visit us at our office for <br />
                                travel assistance and <br />
                                bookings.
                            </p>
                        </Row>
                        <Row>
                            <small className='text-center' style={{ fontWeight: '700', color: ' #014A82' }}> Office #12, Gulberg Plaza,<br /> Main Boulevard, Lahore, <br /> Pakistan</small>
                        </Row>

                    </Card>

                    <Card className='py-5 px-5 col-md-12 g-5' style={{ backgroundColor: 'lightGrey', width: '290px', height: '270px', borderRadius: '20px', gap: '5px' }}>
                        <Row className='d-flex justify-content-center'>
                            <div className="d-flex align-items-center justify-content-center gap-2">
                                <img
                                    src="/images/call.png"
                                    alt=""
                                    style={{
                                        backgroundColor: "white",
                                        borderRadius: "50%",
                                        width: "38px",
                                        height: "38px"
                                    }}
                                />
                                <h3 className="mb-0 fw-semibold">Call Us</h3>
                            </div>
                        </Row>
                        <Row>
                            <p>
                                Call us for quick support and travel guidance.
                            </p>
                        </Row>
                        <Row>
                            <small style={{ fontWeight: '700', color: ' #014A82' }}>Phone: +92 300 1234567</small>
                        </Row>

                    </Card>
                </Row>
            </Container>

            <Container>
                <div className='responsive-map'>
                    <iframe title="Google Maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5709.176658310386!2d-73.94321772594547!3d42.80331724110223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89de6dff0f35693d%3A0x369ebf3845133b6f!2sParkside%20View!5e0!3m2!1sen!2s!4v1766404660030!5m2!1sen!2s" 
                        width="600" height="450" style={{ border: "0" }} allowFullscreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            
            </Container>

            <FormComponent />
            <Last />

        </>
    );
}
