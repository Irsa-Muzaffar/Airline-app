import React from 'react'
import { Link } from 'react-router-dom';
// import Button from 'react-bootstrap/Button';
import { Modal, Container, Row } from 'react-bootstrap';
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef } from "react";
import {
  faCalendar,
  faLocationDot,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";






export function Lalalalal() {



  // --- FIXED: Defined the missing Refs ---
  const departureRef = useRef(null);
  const returnRef = useRef(null);

  const [show, setShow] = useState(false);
  const [activeField, setActiveField] = useState("");
  // const [fromCity, setFromCity] = useState("City or Airport");
  // const [toCity, setToCity] = useState("City or Airport");
  const [fromCity] = useState("City or Airport");
  const [toCity] = useState("City or Airport");
  const [departureDate, setDepartureDate] = useState("Date");
  const [returnDate, setReturnDate] = useState("Date");

  const handleClose = () => {
    setShow(false);
    setActiveField("");
  };

  const handleShow = (field) => {
    setActiveField(field);
    setShow(true);
  };

  // const handleCitySelect = (city) => {
  //   if (activeField === "from") setFromCity(city);
  //   else if (activeField === "to") setToCity(city);
  //   handleClose();
  // };

  // --- FIXED: Defined the missing scrollToApp function ---
  const scrollToApp = (e) => {
    e.preventDefault();
    // This looks for an element with a specific ID or the Ref
    const element = document.getElementById('app-section');
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };




  return (
    <>
      <Container fluid className="mt-2 hero-section">
        <Row className="align-items-center">
          <Col lg={7} xs={12} className="order-2 order-lg-1 d-flex flex-column justify-content-center">
            <Row className="align-items-center justify-content-center ms-5">
              <Col lg={5} xs={12} className="p-0">
                <Form.Label className="ms-3">Flying From:</Form.Label>
                <button className="btn btn-outline-primary w-100 py-3 text-start butn" onClick={() => handleShow("from")}>
                  <FontAwesomeIcon icon={faLocationDot} className="me-2" /> {fromCity}
                </button>
              </Col>
              <Col xs="auto" className="d-flex justify-content-center align-items-center p-0 mx-2">
                <img className="img-fluid pt-3" src="./images/invert.png" alt="" style={{ width: "40px" }} />
              </Col>
              <Col lg={5} xs={12} className="p-0">
                <Form.Label className="ms-3">Flying To:</Form.Label>
                <button className="btn btn-outline-primary w-100 py-3 text-start butn" onClick={() => handleShow("to")}>
                  <FontAwesomeIcon icon={faLocationDot} className="me-2" /> {toCity}
                </button>
              </Col>
            </Row>

            <Row className="align-items-center justify-content-center ms-5 mt-4">
              <Col lg={5} xs={12} className="p-0 position-relative">
                <Form.Label className="ms-3">Departure :</Form.Label>
                <input
                  type="date"
                  ref={departureRef}
                  style={{ visibility: "hidden", position: "absolute" }}
                  onChange={(e) => setDepartureDate(e.target.value)}
                />
                <button className="btn btn-outline-primary w-100 py-3 text-start butn" onClick={() => departureRef.current.showPicker()}>
                  <FontAwesomeIcon icon={faCalendar} className="me-2" /> {departureDate}
                </button>
              </Col>
              <Col xs="auto" className="p-0 mx-2"></Col>
              <Col lg={5} xs={12} className="p-0 position-relative">
                <Form.Label className="ms-3">Returning :</Form.Label>
                <input
                  type="date"
                  ref={returnRef}
                  style={{ visibility: "hidden", position: "absolute" }}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
                <button className="btn btn-outline-primary w-100 py-3 text-start butn" onClick={() => returnRef.current.showPicker()}>
                  <FontAwesomeIcon icon={faCalendar} className="me-2" /> {returnDate}
                </button>
              </Col>
            </Row>

            <Row>
              <Col lg={12} className="d-flex justify-content-center mt-5">
                <Link to={'/buses'} style={{ textDecoration: 'none' }}>
                  <button className="search-trigger-btn">
                    <span className="btn-content">
                      <FontAwesomeIcon className="me-3 search-icon" icon={faMagnifyingGlass} />
                      Explore Available Flights
                    </span>
                  </button>
                </Link>
              </Col>
            </Row>
          </Col>
          <Col lg={5} xs={12} className="order-1 order-lg-2 my-3">
            <img className="img-fluid" src="./images/Image.png" alt="girl" />
          </Col>
        </Row>
      </Container>

      {/* --- FOOTER CARDS --- */}
      <Container className="my-5">
        <Row className="d-flex g-3 justify-content-center">
          <Col lg={4} md={6} sm={12}>
            <Link to={"#"} onClick={scrollToApp} className="text-decoration-none text-dark h-100 d-block">
              <div className="crd rounded-4 p-3 h-100">
                <div className="d-flex align-items-start">
                  <img width={60} src="./images/arrow.png" alt="Download" />
                  <div className="ms-3">
                    <h6>Download Voyanta App</h6>
                    <p>Get the app and start exploring.</p>
                  </div>
                </div>
              </div>
            </Link>
          </Col>
          {/* ... other columns stay the same ... */}
        </Row>
      </Container>

      {/* MODAL (Same as your original logic) */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Select {activeField === "from" ? "Departure" : "Destination"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Table content from your original code */}
        </Modal.Body>
      </Modal>
    </>
  );
}
