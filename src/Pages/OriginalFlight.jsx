
import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Heading from '../component/Heading';
import Last from '../component/Last';

const tab = [
    {
        src: './images/emi.png', width: '80px', save: 'Save PKR. 6,000', pkr: 'PKR 94,500', round: 'Round Trip Price',
        dep: '02:30 AM', place: 'Karachi', time: '2h 15m', arri: '03:45 AM', loc: 'Dubai',
        ret_dep: '10:00 PM', ret_place: 'Dubai', ret_time: '2h 30m', ret_arri: '12:30 AM', ret_loc: 'Karachi'
    },
    {
        src: './images/pia.png', width: '110px', save: 'Save PKR. 7,500', pkr: 'PKR 88,000', round: 'Round Trip Price',
        dep: '06:00 AM', place: 'Lahore', time: '2h 20m', arri: '07:20 AM', loc: 'Istanbul',
        ret_dep: '09:00 PM', ret_place: 'Istanbul', ret_time: '2h 45m', ret_arri: '11:45 PM', ret_loc: 'Lahore'
    },
    {
        src: './images/emi.png', width: '80px', save: 'Save PKR. 6,000', pkr: 'PKR 72,500', round: 'Round Trip Price',
        dep: '10:00 AM', place: 'Lahore', time: '2h 20m', arri: '11:30 AM', loc: 'London',
        ret_dep: '11:00 PM', ret_place: 'London', ret_time: '2h 30m', ret_arri: '01:30 AM', ret_loc: 'Lahore'
    },
    {
        src: './images/dubai.png', width: '110px', save: 'Save PKR. 5,000', pkr: 'PKR 67,000', round: 'Round Trip Price',
        dep: '01:15 PM', place: 'Lahore', time: '2h 20m', arri: '03:00 PM', loc: 'Dubai',
        ret_dep: '08:30 PM', ret_place: 'Dubai', ret_time: '2h 15m', ret_arri: '10:45 PM', ret_loc: 'Lahore'
    },
    {
        src: './images/fly.png', width: '110px', save: 'Save PKR. 9,000', pkr: 'PKR 92,000', round: 'Round Trip Price',
        dep: '04:00 PM', place: 'Lahore', time: '2h 20m', arri: '05:15 PM', loc: 'Jeddah',
        ret_dep: '11:30 PM', ret_place: 'Jeddah', ret_time: '2h 45m', ret_arri: '02:15 AM', ret_loc: 'Lahore'
    },
    {
        src: './images/dubai.png', width: '110px', save: 'Save PKR. 8,000', pkr: 'PKR 69,500', round: 'Round Trip Price',
        dep: '02:30 AM', place: 'Lahore', time: '2h 20m', arri: '03:45 AM', loc: 'Doha',
        ret_dep: '09:15 PM', ret_place: 'Doha', ret_time: '2h 20m', ret_arri: '11:35 PM', ret_loc: 'Lahore'
    },
    {
        src: './images/pia.png', width: '110px', save: 'Save PKR. 7,500', pkr: 'PKR 88,000', round: 'Round Trip Price',
        dep: '06:00 AM', place: 'Lahore', time: '2h 20m', arri: '07:20 AM', loc: 'Istanbul',
        ret_dep: '10:45 PM', ret_place: 'Istanbul', ret_time: '2h 30m', ret_arri: '01:15 AM', ret_loc: 'Lahore'
    },
    {
        src: './images/emi.png', width: '80px', save: 'Save PKR. 6,000', pkr: 'PKR 72,500', round: 'Round Trip Price',
        dep: '10:00 AM', place: 'Lahore', time: '2h 20m', arri: '11:30 AM', loc: 'London',
        ret_dep: '09:00 PM', ret_place: 'London', ret_time: '2h 40m', ret_arri: '11:40 PM', ret_loc: 'Lahore'
    }
];

export default function Buses() {
    return (
        <>
            <div style={{ backgroundColor: '#f4f7f9', minHeight: '100vh', paddingBottom: '50px' }}>
                <Heading />
                <Container>
                    <Row>
                        <Col>
                            <h2 className='text-center mt-4 mb-4' style={{ color: '#004982' }}>
                                <b>Explore Available Flights</b>
                            </h2>
                        </Col>
                    </Row>
                </Container>

                <Container>
                    {tab.map((item, index) => (
                        <div key={index} className="shadow-sm rounded-4 overflow-hidden border mb-4 bg-white">
                            <div style={{ backgroundColor: '#004982', height: '50px', width: '100%' }}></div>

                            <Row className="p-3 p-md-4 align-items-center">


                                <Col lg={8} md={12} className="border-end-md mb-3 mb-lg-0">

                                    <div className="d-flex flex-column flex-md-row align-items-center justify-content-between mb-4 text-center text-md-start">
                                        <div className="mb-2 mb-md-0" style={{ width: '100px', textAlign: 'center' }}>
                                            <img src={item.src} alt="airline" style={{ width: item.width, objectFit: 'contain' }} />
                                        </div>

                                        <div className="mx-md-3">
                                            <h5 className="fw-bold mb-0">{item.dep}</h5>
                                            <p className="text-muted small mb-0">{item.place}</p>
                                        </div>

                                        <div className="flex-grow-1 px-md-4 my-2 my-md-0 w-100" style={{ maxWidth: '250px' }}>
                                            <small className="text-muted d-block text-center">{item.time}</small>
                                            <div className="d-flex align-items-center justify-content-center">
                                                <div style={{ height: '1px', background: '#ccc', flexGrow: 1 }}></div>
                                                <span className="mx-2" style={{ fontSize: '12px', color: '#004982' }}>✈</span>
                                                <div style={{ height: '1px', background: '#ccc', flexGrow: 1 }}></div>
                                            </div>
                                            <small className="text-primary fw-bold d-block text-center" style={{ fontSize: '10px' }}>DEPARTURE</small>
                                        </div>

                                        <div className="mx-md-3">
                                            <h5 className="fw-bold mb-0">{item.arri}</h5>
                                            <p className="text-muted small mb-0">{item.loc}</p>
                                        </div>
                                    </div>

                                    <div className="d-flex flex-column flex-md-row align-items-center justify-content-between pt-4 border-top text-center text-md-start">
                                        <div className="mb-2 mb-md-0" style={{ width: '100px', textAlign: 'center' }}>
                                            <img src={item.src} alt="airline" style={{ width: item.width, objectFit: 'contain', opacity: '0.6' }} />
                                        </div>

                                        <div className="mx-md-3">
                                            <h5 className="fw-bold mb-0 text-secondary">{item.ret_dep}</h5>
                                            <p className="text-muted small mb-0">{item.ret_place}</p>
                                        </div>

                                        <div className="flex-grow-1 px-md-4 my-2 my-md-0 w-100" style={{ maxWidth: '250px' }}>
                                            <small className="text-muted d-block text-center">{item.ret_time}</small>
                                            <div className="d-flex align-items-center justify-content-center">
                                                <div style={{ height: '1px', borderTop: '1px dashed #ccc', flexGrow: 1 }}></div>
                                                <span className="mx-2" style={{ fontSize: '12px', color: '#28a745', transform: 'rotate(180deg)', display: 'inline-block' }}>✈</span>
                                                <div style={{ height: '1px', borderTop: '1px dashed #ccc', flexGrow: 1 }}></div>
                                            </div>
                                            <small className="text-success fw-bold d-block text-center" style={{ fontSize: '10px' }}>RETURN</small>
                                        </div>

                                        <div className="mx-md-3">
                                            <h5 className="fw-bold mb-0 text-secondary">{item.ret_arri}</h5>
                                            <p className="text-muted small mb-0">{item.ret_loc}</p>
                                        </div>
                                    </div>

                                </Col>

                                <Col lg={4} md={12} className="text-center mt-3 mt-lg-0">
                                    <div className="ps-lg-4 border-start-lg">
                                        <span className="badge bg-success mb-2 px-3 py-2 rounded-pill" style={{ fontSize: '12px' }}>
                                            {item.save}
                                        </span>
                                        <h3 className="fw-bold mb-0" style={{ color: '#004982' }}>{item.pkr}</h3>
                                        <p className="text-muted small mb-3">{item.round}</p>
                                        <button className="btn btn-primary w-100 fw-bold py-2" style={{ backgroundColor: '#004982', border: 'none', borderRadius: '8px' }}>
                                            Select Flight
                                        </button>
                                    </div>
                                </Col>

                            </Row>
                        </div>
                    ))}
                </Container>
            </div>
            <Last />
        </>
    );
}