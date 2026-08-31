import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import { Card } from 'react-bootstrap';

export default function MainParts() {

    const picbar = [
        { src: '/images/jahaz.png', cont: 'Flights Booked' },
        { src: '/images/bus.png', cont: 'Buses Booked' },
        { src: '/images/booked.png', cont: 'Hotels Booked' },
        { src: '/images/saman load.png', cont: 'Kilometers Traveled' }
    ];

    return (
        <Container className='my-5'>
            <Row>
                {picbar.map((item, index) => (
                    <Col key={index} md={3} style={{ marginTop: "50px" }}>
                        <div className="bg-white shadow-lg rounded-5 p-3 text-center">
                            <div style={{
                                height: '100px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <img
                                    src={item.src}
                                    alt=""
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        objectFit: 'contain'
                                    }}
                                />
                            </div>
                            <h4 className="mt-3">{item.cont}
                                <div style={{
                                    color: '#014A82',
                                }}> </div>
                            </h4>
                        </div>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}





