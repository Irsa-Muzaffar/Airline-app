import React, { useRef } from "react";
import Header from "../Common/Header.jsx";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import CardGroup from "react-bootstrap/CardGroup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightArrowLeft,
  faCalendar,
  faLocationDot,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { Button } from "react-bootstrap";
import Footer1 from "../Common/Footer1.jsx";
import Entery from "../Common/Entery.jsx";
import { Link } from "react-router-dom";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { Table } from "react-bootstrap";
import App from "./App.jsx";


export default function Home() {
 

  const slides = [
    {
      src: "./images/man.png",
      para: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      intro: "Mike taylor",
      loc: "Lahore, Pakistan",
      ceo: "Chris Thomas",
      thomas: "CEO of Red Button",
    },
    {
      src: "./images/man.png",
      para: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      intro: "Mike taylor",
      loc: "Lahore, Pakistan",
      ceo: "Chris Thomas",
      thomas: "CEO of Red Button",
    },
    {
      src: "./images/man.png",
      para: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      intro: "Mike taylor",
      loc: "Lahore, Pakistan",
      ceo: "Chris Thomas",
      thomas: "CEO of Red Button",
    },
  ];

  const trips = [
    {
      src: "./images/1.png",
      title: "Rome, Italy",
      cost: "$5,42k",
      time: "10 Days Trip",
    },
    {
      src: "./images/2.jpg",
      title: "Paris, France",
      cost: "$4,95k",
      time: "8 Days Trip",
    },
    {
      src: "./images/3.png",
      title: "London, UK",
      cost: "$6,10k",
      time: "12 Days Trip",
    },
  ];

  const tryss = [
    { src: "./images/jhaz.png", title: "700k+", next: "Flights Booked" },
    { src: "./images/bus.png", title: "300k+", next: "Buses Booked" },
    { src: "./images/bed.png", title: "50k+", next: "Hotels Booked" },
    { src: "./images/van.png", title: "20m+", next: "Kilometers Traveled" },
  ];

  const items = [
    { src: "./images/F.png", title: "Ferrari", width: 140 },
    { src: "./images/ball.png", title: "Pepsi", width: 60 },
    { src: "./images/flower.png", title: "Michelin", width: 60 },
    { src: "./images/nikie.png", title: "Nike", width: 140 },
    { src: "./images/mc.png", title: "McDonald's", width: 70 },
    { src: "./images/hash.png", title: "Chanel", width: 100 },
  ];

  const [show, setShow] = useState(false);
  const [activeField, setActiveField] = useState("");
  const [fromCity, setFromCity] = useState("City or Airport");
  const [toCity, setToCity] = useState("City or Airport");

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

  const handleCitySelect = (city) => {
    if (activeField === "from") {
      setFromCity(city);
    } else if (activeField === "to") {
      setToCity(city);
    }
    handleClose();
  };

  return (
    <>
      <Header />

      <Container fluid className="mt-2 hero-section">
        <Row className="align-items-center">
          <Col
            lg={7}
            xs={12}
            className="order-2 order-lg-1 d-flex flex-column justify-content-center"
          >
            <Row className="align-items-center justify-content-center ms-5">
              <Col lg={5} xs={12} className="p-0">
                <Form.Label className="ms-3">Flying From:</Form.Label>
                <button
                  className="btn btn-outline-primary w-100 py-3 text-start butn"
                  onClick={() => handleShow("from")}
                >
                  <FontAwesomeIcon icon={faLocationDot} className="me-2" />
                  {fromCity}
                </button>
              </Col>

              <Col
                xs="auto"
                className="d-flex justify-content-center align-items-center p-0 mx-2"
              >
                <img
                  className="img-fluid pt-3"
                  src="./images/invert.png"
                  alt=""
                  style={{ width: "40px" }}
                />
              </Col>

              <Col lg={5} xs={12} className="p-0">
                <Form.Label className="ms-3">Flying To:</Form.Label>
                <button
                  className="btn btn-outline-primary w-100 py-3 text-start butn"
                  onClick={() => handleShow("to")}
                >
                  <FontAwesomeIcon icon={faLocationDot} className="me-2" />
                  {toCity}
                </button>
              </Col>
            </Row>

            <Modal
              show={show}
              onHide={handleClose}
              animation={false}
              centered
              scrollable
              size="lg"
            >
              <Modal.Header closeButton>
                <Modal.Title>
                  Select{" "}
                  {activeField === "from"
                    ? "Departure City"
                    : "Destination City"}
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Table
                  striped
                  bordered
                  hover
                  className="text-center"
                  style={{ tableLayout: "fixed" }}
                >
                  <tbody>
                    {activeField === "from" ? (
                      <tr>
                        <td style={{ width: "30%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Karachi")}
                          >
                            Karachi
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Lahore")}
                          >
                            Lahore
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Islamabad")}
                          >
                            Islamabad
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Rawalpindi")}
                          >
                            Rawalpindi
                          </Button>
                        </td>
                        <td style={{ width: "25%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Peshawar")}
                          >
                            Peshawar
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Multan")}
                          >
                            Multan
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Faisalabad")}
                          >
                            Faisalabad
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Sialkot")}
                          >
                            Sialkot
                          </Button>
                        </td>
                        <td style={{ width: "30%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Quetta")}
                          >
                            Quetta
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Bahawalpur")}
                          >
                            Bahawalpur
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Dera Ghazi Khan")}
                          >
                            Dera Ghazi Khan
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Rahim Yar Khan")}
                          >
                            Rahim Yar Khan
                          </Button>
                        </td>
                        <td style={{ width: "25%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Turbat")}
                          >
                            Turbat
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Gwadar")}
                          >
                            Gwadar
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Skardu")}
                          >
                            Skardu
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Gilgit")}
                          >
                            Gilgit
                          </Button>
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td style={{ width: "30%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Dubai")}
                          >
                            Dubai
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Abu Dhabi")}
                          >
                            Abu Dhabi
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Sharjah")}
                          >
                            Sharjah
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Doha")}
                          >
                            Doha
                          </Button>
                        </td>
                        <td style={{ width: "25%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Jeddah")}
                          >
                            Jeddah
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Riyadh")}
                          >
                            Riyadh
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Dammam")}
                          >
                            Dammam
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Muscat")}
                          >
                            Muscat
                          </Button>
                        </td>
                        <td style={{ width: "30%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("London")}
                          >
                            London
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Birmingham")}
                          >
                            Birmingham
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Manchester")}
                          >
                            Manchester
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Manama")}
                          >
                            Manama
                          </Button>
                        </td>
                        <td style={{ width: "25%" }}>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Frankfurt")}
                          >
                            Frankfurt
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Paris")}
                          >
                            Paris
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Istanbul")}
                          >
                            Istanbul
                          </Button>
                          <Button
                            className="m-1 w-100 py-2 biutn"
                            onClick={() => handleCitySelect("Rome")}
                          >
                            Rome
                          </Button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </Modal.Body>
            </Modal>

            <Row className="align-items-center justify-content-center ms-5 mt-4">
              <Col lg={5} xs={12} className="p-0 position-relative">
                <Form.Label className="ms-3">Departure :</Form.Label>
                <input
                  type="date"
                  ref={departureRef}
                  style={{ visibility: "hidden", position: "absolute" }}
                  onChange={(e) => setDepartureDate(e.target.value)}
                />
                <button
                  className="btn btn-outline-primary w-100 py-3 text-start butn"
                  onClick={() => departureRef.current.showPicker()}
                >
                  <FontAwesomeIcon icon={faCalendar} className="me-2" />{" "}
                  {departureDate}
                </button>
              </Col>

              <Col
                xs="auto"
                className="d-flex justify-content-center align-items-center p-0 mx-2"
              >
                <img
                  className="img-fluid pt-3"
                  src="./images/invert.png"
                  alt=""
                  style={{ width: "40px" }}
                />
              </Col>

              <Col lg={5} xs={12} className="p-0 position-relative">
                <Form.Label className="ms-3">Returning :</Form.Label>
                <input
                  type="date"
                  ref={returnRef}
                  style={{ visibility: "hidden", position: "absolute" }}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
                <button
                  className="btn btn-outline-primary w-100 py-3 text-start butn"
                  onClick={() => returnRef.current.showPicker()}
                >
                  <FontAwesomeIcon icon={faCalendar} className="me-2" />{" "}
                  {returnDate}
                </button>
              </Col>
            </Row>

            <Row>
            <Link to={'/buses'} style={{textDecoration:'none'}}>
            <Col lg={12}>
                <div className="d-flex justify-content-center mt-5">
                  <button className="search-trigger-btn">
                    <span className="btn-content">
                      <FontAwesomeIcon
                        className="me-3 search-icon"
                        icon={faMagnifyingGlass}
                      />
                      Explore Available Flights
                    </span>
                    <div className="btn-bg-hover"></div>
                  </button>
                </div>
              </Col>
            </Link>
            </Row>
          </Col>

          <Col lg={5} xs={12} className="order-1 order-lg-2 my-3">
            <img className="img-fluid" src="./images/Image.png" alt="girl" />
          </Col>
        </Row>
      </Container>

      <Container className="my-5">
        <Row className="d-flex g-3 justify-content-center">
          <Col lg={4} md={6} sm={12}>
            <Link
              to={"#"}
              onClick={scrollToApp}
              className="text-decoration-none text-dark h-100 d-block"
            >
              <div className="crd rounded-4 p-3 h-100">
                <div className="d-flex align-items-start">
                  <img width={60} src="./images/arrow.png" alt="Download" />
                  <div className="ms-3">
                    <h6>Download Voyanta App</h6>
                    <p>Download the Voyanta app and start exploring.</p>
                  </div>
                </div>
              </div>
            </Link>
          </Col>

          <Col lg={4} md={6} sm={12}>
            <Link
              to="/Contactus"
              className="text-decoration-none text-dark h-100 d-block"
            >
              <div className="crd rounded-4 p-3 h-100">
                <div className="d-flex align-items-start">
                  <img width={60} src="./images/phoness.png" alt="Help" />
                  <div className="ms-3">
                    <h6>Help Centre</h6>
                    <p>Need help? Our support team is here for you.</p>
                  </div>
                </div>
              </div>
            </Link>
          </Col>

          <Col lg={4} md={6} sm={12}>
            <div className="crd rounded-4 p-3 h-100">
              <div className="d-flex align-items-start">
                <img width={60} src="./images/note.png" alt="Manage" />
                <div className="ms-3">
                  <h6>Manage Booking</h6>
                  <p>View or update your trip details with ease.</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <Container>
        <Row className="text-center">
          <Col>
            <h2>
              <b>Our Services</b>
            </h2>
          </Col>
        </Row>
      </Container>

      <Container>
        <Row className="g-4 text-center my-5">
          {[
            {
              src: "./images/lamp.png",
              title: "Calculated Weather",
              text: "Get accurate weather forecasts for your travel dates, so you can plan and pack with confidence.",
              width: "70px",
              height: "70px",
            },
            {
              src: "./images/aero.png",
              title: "Best Flights",
              text: "Find the best flight options with the lowest fares, shortest routes and trusted airlines all in one place.",
              width: "70px",
              height: "70px",
            },
            {
              src: "./images/mic.png",
              title: "Local Events",
              text: "Discover local events happening during your trip to make the most of your experience.",
              width: "70px",
              height: "70px",
            },
            {
              src: "./images/nut.png",
              title: "Customization",
              text: "Tailor your trip with customized itineraries, activities, and services to match your preferences.",
              width: "70px",
              height: "70px",
            },
          ].map((item, idx) => (
            <Col key={idx} lg={3} md={6} sm={12} className="mb-4">
              <Card className="crd h-100 text-center">
                <Card.Img
                  className="mx-auto mt-3"
                  style={{
                    width: item.width,
                    height: item.height,
                    objectFit: "contain",
                  }}
                  variant="top"
                  src={item.src}
                />
                <Card.Body>
                  <Card.Title>
                    <h6>{item.title}</h6>
                  </Card.Title>
                  <Card.Text>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Container>
        <Row className="text-center">
          <Col>
            <h2>
              <b>Our Featured Partners</b>
            </h2>
          </Col>
        </Row>
      </Container>

      <Container className="my-3 px-5 text-center">
        <Row className="g-3">
          {items.map((item, idx) => (
            <Col key={idx} lg={2} md={4} sm={6}>
              <Card
                className="d-flex justify-content-center align-items-center py-4 crd"
                style={{ height: "200px" }}
              >
                <div className="d-flex flex-column justify-content-center align-items-center">
                  <Card.Img
                    variant="top"
                    style={{ width: item.width, objectFit: "contain" }}
                    src={item.src}
                  />
                  <Card.Title className="mt-2">
                    <i>{item.title}</i>
                  </Card.Title>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Container>
        <Row className="text-center">
          <Col className="my-4">
            <h2>
              <b>Our Top Destination</b>
            </h2>
          </Col>
        </Row>

        <CardGroup>
          {trips.map((item, idx) => (
            <Card key={idx} className="mx-2">
              <Card.Img
                style={{ height: "400px", objectFit: "cover" }}
                variant="top"
                src={item.src}
              />
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <Card.Title className="mb-0">{item.title}</Card.Title>
                  <span className="fw-bold">{item.cost}</span>
                </div>
                <div className="mt-2 text-muted">{item.time}</div>
              </Card.Body>
            </Card>
          ))}
        </CardGroup>
      </Container>

      <div ref={appSectionRef}>
        <App />
      </div>

      <Container>
        <Row className="text-center mt-5">
          {tryss.map((item, idx) => (
            <Col key={idx} className="mb-3 ">
              <div
                className="d-flex flex-column justify-content-center align-items-center rounded-5"
                style={{ height: 200, backgroundColor: "#f7f3f3" }}
              >
                <div className="d-flex justify-content-center align-items-center gap-2">
                  <img src={item.src} style={{ width: 60 }} />
                  <h2 className="mb-0 fw-bold">{item.title}</h2>
                </div>
                <h5 className="mt-2 px-5" style={{ color: "#004982" }}>
                  {item.next}
                </h5>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      <Container className="my-5">
        <Row className="text-center mb-4">
          <Col>
            <h2>Testimonials</h2>
          </Col>
        </Row>

        <Row>
          <Col
            lg={6}
            className="d-flex flex-column justify-content-center align-item-center"
          >
            <h4>What Our Travelers Say</h4>
            <p>
              Hear from real Voyanta travelers who explored the world with us.
              From smooth bookings to unforgettable experiences, discover why
              our customers love planning their journeys with Voyanta.
            </p>
          </Col>

          <Col lg={6} sm={6} className="">
            <Swiper
              spaceBetween={160}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation={true}
              modules={[Autoplay]}
              onAutoplayTimeLeft={onAutoplayTimeLeft}
              className="mySwiper"
            >
              <SwiperSlide>
                <img
                  src="./images/man.png"
                  className="rounded-circle man"
                  alt=""
                />
                <div className="white slip ps-4 pt-3 pb-1">
                  <p className="pe-5">
                    “On the Windows talking painted pasture yet its express
                    parties use. Sure last upon he same as knew next. Of
                    believed or diverted no.”
                  </p>
                  <h5>Mike taylor</h5>
                  <p>Lahore, Pakistan</p>
                </div>

                <div className="ps-5 ms-5">
                  <h6>Chris Thomas</h6>
                  <p>CEO of Red Button</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src="./images/p1.png"
                  className="rounded-circle man"
                  alt=""
                />
                <div className="white slip ps-4 pt-3 pb-1">
                  <p className="pe-5">
                    “Hashim is a dedicated and reliable person who approaches
                    every task with focus and sincerity. His calm attitude and
                    strong sense of responsibility make him a valuable team
                    member. ”
                  </p>
                  <h5>Hashim Karadar</h5>
                  <p> Pakistan</p>
                </div>

                <div className="ps-5 ms-5">
                  <h6>Enemy of Zumer Yousaf</h6>
                  <p>Passionate Lawyer</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src="./images/p2.png"
                  className="rounded-circle man"
                  alt=""
                />
                <div className="white slip ps-4 pt-3 pb-1">
                  <p className="pe-5">
                    “Fariz Ghazi is a motivated and focused individual who
                    approaches his work with dedication and responsibility. His
                    positive attitude and willingness to learn make him a
                    valuable presence in any team. ”
                  </p>
                  <h5>Faris Ghazi</h5>
                  <p>Lahore, Pakistan</p>
                </div>

                <div className="ps-5 ms-5">
                  <h6> Namal's hero</h6>
                  <p>CEO of Mafia</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src="./images/p3.png"
                  className="rounded-circle man"
                  alt=""
                />
                <div className="white slip ps-4 pt-3 pb-1">
                  <p className="pe-5">
                    “Qais Kambeer is a dedicated and creative individual known
                    for his passion, hard work, and commitment to excellence. He
                    consistently brings positive energy and innovative thinking
                    to everything he does.”
                  </p>
                  <h5>Qais Kambeer</h5>
                  <p>Islamabad, Pakistan</p>
                </div>

                <div className="ps-5 ms-5">
                  <h6>Saviour</h6>
                  <p>CEO of Qaisam</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src="./images/girl.png"
                  className="rounded-circle man"
                  alt=""
                />
                <div className="white slip ps-4 pt-3 pb-1">
                  <p className=" pe-5">
                    “Zumar Yousaf is a confident and hardworking individual who
                    consistently strives for excellence in everything she does.
                    Her determination and positive mindset make her stand out
                    both personally and professionally. ”
                  </p>
                  <h5>Zumar Yousaf</h5>
                  <p>Lahore, Pakistan</p>
                </div>

                <div className="ps-5 ms-5">
                  <h6>Rival of Hashim</h6>
                  <p>Self Esteemed</p>
                </div>
              </SwiperSlide>
            </Swiper>
          </Col>
        </Row>
      </Container>
      <Entery />

      <Footer1 />
    </>
  );
}