import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Modal,
  Container,
  Table,
  Row,
  Col,
  Form,
  Button,
  InputGroup,
  Dropdown
} from 'react-bootstrap';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faLocationDot,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

const Heading = (props) => {
  const [show, setShow] = useState(false);
  const [activeField, setActiveField] = useState("");

  const handleShow = (type) => {
    setActiveField(type);
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);
  // const [password, setPassword] = useState("");
  const [countryCode, setCountryCode] = useState("");

  const changePhone = (e) => {
    const value = e.target.value;
    if (value === '' || (/^[0-9]+$/.test(value) && value.length <= 11)) {
      setPhone(value);
      if (value.length > 0 && value.length < 11) {
        setError(true);
      } else {
        setError(false);
      }
    }
  };

  // const changePassword = (e) => setPassword(e.target.value);
  // const changeCountryCode = (e) => setCountryCode(e.target.value);
  // const [OnecountryCode, OnesetCountryCode] = useState("+92");
  const [countryFlag, setCountryFlag] = useState("/images/pakistan.png");

  const [securityCode, setSecurityCode] = useState("");
  const [isTextVisible, setIsTextVisible] = useState(false);

  const handleInputChange = (e) => setSecurityCode(e.target.value);
  const toggleVisibility = () => setIsTextVisible(!isTextVisible);

  // const notify = () => toast("Wow so easy!");

  return (
    <>
      <nav className="navbar navbar-expand-lg shadow-lg" style={{ background: "white" }}>
        <div className="container-fluid bg-light ps-4">
          <Link to='/'>
            <img src="image1.png" alt="Logo" style={{ height: '4rem', width: "10rem" }} />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="true"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto gap-4 mb-2 mb-lg-0">
              <li className="nav-item"><Link to="/" className="nav-link animated-link ">Home</Link></li>
              <li className="nav-item"><Link to="/Flight" className="nav-link animated-link ">Flight</Link></li>
              <li className="nav-item"><Link to="/visas" className="nav-link animated-link ">Visa</Link></li>
              <li className="nav-item"><Link to="/about" className="nav-link animated-link ">AboutUs</Link></li>
            </ul>
            <div className="d-flex gap-2 text-center">
              {/* Login Button: Hover par color change hoga */}
              <button className='btn btn-outline-primary log log-login'>
                Login
              </button>

              {/* SignIn Button: Hamesha primary background ke saath */}
              <button
                className="btn btn-primary log log-signin"
                onClick={() => handleShow("SignIn")}
                type="button"
              >
                SignIn
              </button>
            </div>
          </div>
        </div>
      </nav>

      <Modal show={show} onHide={handleClose} centered size="md">
        <Modal.Header closeButton>
          <Modal.Title className="w-100 text-center">
            {activeField === "SignIn" ? "Sign In to Your Account" : "Welcome"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="px-4 py-4">
          <Container>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <InputGroup>
                  <Dropdown onSelect={(val) => setCountryCode(val)}>
                    <Dropdown.Toggle
                      variant="outline-secondary"
                      style={{
                        borderTopRightRadius: 0,
                        borderBottomRightRadius: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      <img src={countryFlag} width="20" alt="" /> {countryCode}
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      <Dropdown.Item eventKey="+92" onClick={() => setCountryFlag("/images/pakistan.png")}>
                        <img src="/images/pakistan.png" width="20" className="me-2" alt="" /> Pakistan (+92)
                      </Dropdown.Item>
                      <Dropdown.Item eventKey="+1" onClick={() => setCountryFlag("/images/usa.png")}>
                        <img src="/images/usa.png" width="20" className="me-2" alt="" /> USA (+1)
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>

                  <Form.Control
                    type="text"
                    value={phone}
                    onChange={changePhone}
                    placeholder="03XXXXXXXXX"
                    style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                    isInvalid={error}
                  />
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={isTextVisible ? "text" : "password"}
                    value={securityCode}
                    onChange={handleInputChange}
                    placeholder="Type here..."
                  />
                  <InputGroup.Text
                    onClick={toggleVisibility}
                    style={{ cursor: 'pointer', backgroundColor: 'white' }}
                  >
                    <i className={isTextVisible ? "fas fa-eye" : "fas fa-eye-slash"}></i>
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              <div className="text-center mb-3">
                <Link
                  to="/forgot-password"
                  style={{
                    textDecoration: 'none',
                    color: '#0d6efd',
                    fontWeight: '500',
                    fontSize: '14px'
                  }}
                >
                  Forget Password?
                </Link>
              </div>

              <Button
                variant="primary"
                type="submit"
                disabled={phone.length !== 11 || securityCode === "" || !countryCode}
                className="w-100 mb-3 py-2"
                style={{ borderRadius: '8px' }}
              >
                Submit
              </Button>

              <div className="text-center text-muted mb-3 small">OR</div>

              <Button variant="outline-dark" className="w-100 mb-2 d-flex align-items-center justify-content-center gap-2 py-2" style={{ backgroundColor: 'white' }}>
                <img src="google.png" width="20" alt="Google" />
                Continue with Google
              </Button>

              <Button variant="outline-dark" className="w-100 d-flex align-items-center justify-content-center gap-2 py-2" style={{ backgroundColor: 'white' }}>
                <img src="/images/facebook.png" width="20" alt="Facebook" />
                Continue with Facebook
              </Button>
            </Form>
          </Container>
        </Modal.Body>
      </Modal>
    </>
  );
};

export function Landingpage() {
  // const navigate = useNavigate();
  const departureRef = useRef(null);
  const returnRef = useRef(null);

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
    if (activeField === "from") setFromCity(city);
    else if (activeField === "to") setToCity(city);
    handleClose();
  };

  const handleSearchClick = (e) => {
    if (
      fromCity === "City or Airport" ||
      toCity === "City or Airport" ||
      departureDate === "Date" ||
      returnDate === "Date"
    ) {
      e.preventDefault();
      toast.error("Please select Cities and Dates first!", {
        position: "top-center",
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="container-fluid text-center px-5 py-5" style={{ backgroundColor: '#f8f9fa' }}>
      <ToastContainer />

      <Row className="align-items-center">
        <Col lg={8} xs={12} className="order-lg-first order-last p-5">
          <Container className="text-start">
            <Row className="g-4">
              <Col md={5} xs={12}>
                <Form.Label><h3>Flying From:</h3></Form.Label>
                <button className="btn bun btn-light border w-100 py-3 text-start shadow-sm" onClick={() => handleShow("from")}>
                  <FontAwesomeIcon icon={faLocationDot} style={{ fontSize: '2rem' }} className="me-2 text-primary custom-icon" />
                  {fromCity}
                </button>
              </Col>

              <Col md={1} className="d-none d-md-flex align-items-end justify-content-center pb-3">
                <img src="image3.png" alt="arrow" style={{ width: '30px' }} />
              </Col>

              <Col md={5} xs={12}>
                <Form.Label><h3>Flying To:</h3></Form.Label>
                <button className="btn btn-light bun border w-100 py-3 text-start shadow-sm" onClick={() => handleShow("to")}>
                  <FontAwesomeIcon icon={faLocationDot} style={{ fontSize: '2rem' }} className="me-2 text-primary custom-icon" />
                  {toCity}
                </button>
              </Col>

              <Col md={5} xs={12} className="position-relative">
                <Form.Label><h3>Departure :</h3></Form.Label>
                <input type="date" ref={departureRef} style={{ position: 'absolute', left: '50%', top: '50%', opacity: 0, width: '1px', height: '1px', pointerEvents: 'none' }} onChange={(e) => setDepartureDate(e.target.value)} />
                <button type="button" className="btn bun btn-light border w-100 py-3 text-start shadow-sm" onClick={() => departureRef.current.showPicker()}>
                  <FontAwesomeIcon icon={faCalendar} style={{ fontSize: '2rem' }} className="me-2 text-primary custom-icon" />
                  {departureDate}
                </button>
              </Col>

              <Col md={1} className="d-none d-md-flex align-items-end justify-content-center pb-3">
                <img src="image3.png" alt="arrow" style={{ width: '30px' }} />
              </Col>

              <Col md={5} xs={12} className="position-relative">
                <Form.Label><h3>Returning:</h3></Form.Label>
                <input type="date" ref={returnRef} style={{ position: 'absolute', left: '50%', top: '50%', opacity: 0, width: '1px', height: '1px', pointerEvents: 'none' }} onChange={(e) => setReturnDate(e.target.value)} />
                <button type="button" className="btn bun btn-light border w-100 py-3 text-start shadow-sm" onClick={() => returnRef.current.showPicker()}>
                  <FontAwesomeIcon icon={faCalendar} style={{ fontSize: '2rem' }} className="me-2 text-primary custom-icon" />
                  {returnDate}
                </button>
              </Col>
            </Row>

            <Link to={'/Flight'} style={{ textDecoration: 'none' }} onClick={handleSearchClick}>
              <div className="mt-5 d-flex justify-content-center">
                <button type="button" className="search-btn-animate">
                  <span>Search Flights</span>
                  <FontAwesomeIcon icon={faMagnifyingGlass} className="ms-3 search-icon" />
                </button>
              </div>
            </Link>
          </Container>
        </Col>

        <Col lg={4} xs={12} className="p-0">
          <img src="/images/hero.png" className="img-fluid" alt="Hero" style={{ maxHeight: "500px", objectFit: 'contain' }} />
        </Col>
      </Row>

      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Select {activeField === "from" ? "Departure" : "Destination"} City</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table hover responsive borderless>
            <tbody>
              <tr>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Dubai")}>Dubai</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("London")}>London</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Jeddah")}>Jeddah</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Riyadh")}>Riyadh</Button></td>
              </tr>
              <tr>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Abu Dhabi")}>Abu Dhabi</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Paris")}>Paris</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Istanbul")}>Istanbul</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Frankfurt")}>Frankfurt</Button></td>
              </tr>
              <tr>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Abu Dhabi")}>Abu Dhabi</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Paris")}>Paris</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Istanbul")}>Istanbul</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Frankfurt")}>Frankfurt</Button></td>
              </tr>
              <tr>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Abu Dhabi")}>Abu Dhabi</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Paris")}>Paris</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Istanbul")}>Istanbul</Button></td>
                <td><Button variant="outline-primary" className="w-100" onClick={() => handleCitySelect("Frankfurt")}>Frankfurt</Button></td>
              </tr>
            </tbody>
          </Table>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Heading;