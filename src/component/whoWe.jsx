import React from 'react';
import { Container, Row, Card, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function WhoWe() {
    // Top 4 feature cards data
    const features = [
        { src: '/images/van.png', title: '1. All-in-One Travel', text: 'Unlike many other agencies, Voyanta lets you book both international flights and intercity bus tickets — all from a single, easy-to-use platform.' },
        { src: '/images/madel.png', title: '2. Reliable Service', text: 'We’re known for transparent pricing, secure bookings, and 24/7 customer support, ensuring your journey is smooth from start to finish.' },
        { src: '/images/pak.png', title: '3. Pakistan-Focused', text: 'Tailored for Pakistani travelers, we offer local routes, regional expertise, and services that fit your lifestyle and travel needs.' },
        { src: '/images/experience.png', title: '4. Modern Experience', text: 'Voyanta is designed for today’s traveler – mobile-friendly, fast, and intuitive, making booking a breeze anytime, anywhere.' },
    ];

    // Destinations data
    const destinations = [
        { src: '/images/euorope.jpg', text: 'EUROPE & BRITAIN', link: '/Euorope' },
        { src: '/images/canada.jpg', text: 'USA & CANADA', link: '/canada' },
        { src: '/images/america.jpg', text: 'LATIN AMERICA', link: '/America' },
        { src: '/images/africa.jpg', text: 'AFRICA & MIDDLE EAST', link: '/Africa' },
        { src: '/images/asia.jpg', text: 'ASIA', link: '/Asia' },
        { src: '/images/newzland.jpg', text: 'AUSTRALIA & NEW ZEALAND', link: '/newzealand' },
    ];

    return (
        <Container className="py-5">
            {/* Header Section */}
            <Row className="text-center mb-4">
                <Col>
                    <h1 className="fw-bold">Who we are?</h1>
                    <p className="mx-auto mt-3" style={{ maxWidth: '700px' }}>
                        Unlike many other travel agencies, Voyanta offers both international flight bookings
                        and intercity bus reservations all from one platform. We make travel planning simple and seamless.
                    </p>
                </Col>
            </Row>

            {/* Features Section - Responsive Grid */}
            <Row className="g-4 mb-5">
                {features.map((item, index) => (
                    <Col lg={3} md={6} sm={12} key={index}>
                        <Card className="h-100 shadow-sm p-3 border-0 text-center">
                            <img 
                                src={item.src} 
                                alt={item.title} 
                                style={{ height: '60px', width: '60px', objectFit: 'contain', margin: '0 auto 15px' }} 
                            />
                            <Card.Body className="p-0">
                                <h5 className="fw-bold mb-3">{item.title}</h5>
                                <Card.Text className="text-muted small">
                                    {item.text}
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Destination Header */}
            <Row className="text-center my-5">
                <Col>
                    <h2 className="fw-bold">Where can you go?</h2>
                </Col>
            </Row>

            {/* Destinations Grid */}
            <Row className="g-4">
                {destinations.map((item, index) => (
                    <Col lg={4} md={6} xs={12} key={index}>
                        <Link to={item.link} className="text-decoration-none">
                            <div
                                className="destination-card"
                                style={{
                                    position: "relative",
                                    height: "250px",
                                    backgroundImage: `url(${item.src})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    borderRadius: "15px",
                                    overflow: "hidden",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "transform 0.3s ease"
                                }}
                            >
                                {/* Overlay */}
                                <div style={{
                                    position: "absolute",
                                    inset: 0,
                                    backgroundColor: "rgba(0, 0, 0, 0.45)",
                                    zIndex: 1
                                }}></div>

                                {/* Text */}
                                <h4 style={{ 
                                    position: "relative", 
                                    zIndex: 2, 
                                    color: "white", 
                                    fontWeight: "bold",
                                    textAlign: "center",
                                    padding: "0 10px"
                                }}>
                                    {item.text}
                                </h4>
                            </div>
                        </Link>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}