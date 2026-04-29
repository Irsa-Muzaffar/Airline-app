import React, { useRef } from 'react' // Added useRef
import { Col, Container, Row } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";

function Herosection() {
    const navigate = useNavigate();

    // 1. Create the reference
    const scrollDivRef = useRef(null);

    // 2. Create the scroll function
    const handleScroll = () => {
        scrollDivRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <div className="container text-center my-5">
                <div className="row g-4">

                    <div className="col-md-4 ">
                        <div className="d-flex ice app-box rounded-4 info p-4 gap-3"
                            onClick={handleScroll} style={{ cursor: 'pointer' }}> {/* Added click handler */}
                            <i className="fa-solid fa-circle-arrow-down fa-4x io"></i>
                            <div className="text-start">
                                <h6>Download Voyanta App</h6>
                                <p>Download the Voyanta app and start <br /> exploring.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <button className="d-flex ice app-box rounded-4 info p-4 gap-3"
                            onClick={() => navigate("/contect")}
                            style={{ border: 'none' }}
                        >
                            <i className="fa-regular fa-headphones fa-4x io"></i>

                            <div className="text-start">
                                <h6>Help Centre</h6>
                                <p>Need help? Our support team is here <br /> for you.</p>
                            </div>
                        </button>
                    </div>

                    <div className="col-md-4 ">
                        <div className="d-flex ice app-box rounded-4 info p-4 gap-3">
                            <i className="fa-solid fa-book-atlas fa-4x io"></i>
                            <div className="text-start">
                                <h6>Manage Booking</h6>
                                <p>View or update your trip details with <br /> ease.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="container my-5">
                <h1 className="d-flex justify-content-center mt-5">
                    Our Services
                </h1>

                <div className="row text-center justify-content-center g-4 mt-4">

                    <div className="col-12 col-md-3 mb-3 ">
                        <div className="feature-box shadow-lg  p-3">
                            <img src="image5.png" alt="weather" className="image" />
                            <strong>Calculated Weather</strong>
                            <p>Get accurate weather forecasts for your travel dates, so you can plan and pack with confidence.</p>
                        </div>
                    </div>

                    <div className="col-12 col-md-3 mb-3 ">
                        <div className="feature-box shadow-lg  p-3">
                            <img src="image6.png" alt="best flight" className="image" />
                            <strong>Best Flights</strong>
                            <p>Find the best flight options with the lowest fares, shortest routes and trusted airlines all in one place.</p>
                        </div>
                    </div>

                    <div className="col-12 col-md-3 mb-3 ">
                        <div className="feature-box shadow-lg p-3">
                            <img src="image7.png" alt="Events" className="image" />
                            <strong>Local Events</strong>
                            <p>Discover local events happening during your trip to make the most of your experience.</p>
                        </div>
                    </div>

                    <div className="col-12 col-md-3 mb-3 ">
                        <div className="feature-box shadow-lg  p-3">
                            <img src="image8.png" alt="customization" className="image" />
                            <strong>Customization</strong>
                            <p>Tailor your trip with customized itineraries, activities, and services to match your preferences.</p>
                        </div>
                    </div>

                </div>
            </div>


            <h1 className='d-flex justify-content-center mt-5'>
                Our Featured Partners
            </h1>
            <div className="container text-center my-5">
                <div className="row g-3">

                    <div className="col-12 col-lg-2">
                        <div className="bg-white shadow-lg p-3" style={{ height: '180px' }}>
                            <img src="image9.png" alt="" className="img-fluid mt-5" style={{ height: '30px' }} />
                            <h3 className='ooo my-3'>Ferrari</h3>
                        </div>
                    </div>

                    <div className="col-12 col-lg-2">
                        <div className="bg-white shadow-lg p-3" style={{ height: '180px' }}>
                            <img src="image10.png" alt="" className="img-fluid" style={{ height: '80px' }} />
                            <h3 className='ooo my-3'>Pepsi</h3>
                        </div>
                    </div>

                    <div className="col-12 col-lg-2">
                        <div className="bg-white shadow-lg p-3" style={{ height: '180px' }}>
                            <img src="image11.png" alt="" className="img-fluid" style={{ height: '80px' }} />
                            <h3 className='ooo my-3'>Michelin</h3>
                        </div>
                    </div>

                    <div className="col-12 col-lg-2">
                        <div className="bg-white shadow-lg p-3" style={{ height: '180px' }}>
                            <img src="image12.png" alt="" className="img-fluid" style={{ height: '80px' }} />
                            <h3 className='ooo my-3'>Nike</h3>
                        </div>
                    </div>

                    <div className="col-12 col-lg-2">
                        <div className="bg-white shadow-lg p-3" style={{ height: '180px' }}>
                            <img src="image13.png" alt="" className="img-fluid" style={{ height: '80px' }} />
                            <h3 className='ooo my-3'>McDonald's</h3>
                        </div>
                    </div>

                    <div className="col-12 col-lg-2">
                        <div className="bg-white shadow-lg p-3" style={{ height: '180px' }}>
                            <img src="image14.png" alt="" className="img-fluid" style={{ height: '80px' }} />
                            <h3 className='ooo my-3'>Chanel</h3>
                        </div>
                    </div>

                </div>
            </div>


            <h1 className='d-flex justify-content-center mt-5 my-5'>
                Our Top Destination
            </h1>
            <div className="container text-center my-5 mt-5">
                <div className="row">
                    <div className="col-12 col-lg-4 ">
                        <div className="card rounded-5" style={{ width: '15rem;' }}>
                            <img src="destination1.png" className="card-img-top rounded-5" alt="..."
                                style={{ height: '450px', }} />
                            <div className="card-body">
                                <pre> <strong className="card-text">Rome, Italty</strong>                            $5,42k</pre>
                                <div className='d-flex gap-3'>
                                    <i class="fa-regular fa-paper-plane text-start"></i><p>10 Days Trip</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4">
                        <div className="card rounded-5" style={{ width: '18rem;' }}>
                            <img src="destination2.jpg" className="card-img-top rounded-5" alt="..."
                                style={{ height: '450px', }} />
                            <div className="card-body">
                                <pre> <strong className="card-text">London, UK</strong>                          $4.2k</pre>
                                <div className='d-flex gap-3 '>
                                    <i class="fa-regular fa-paper-plane text-start"></i><p>12 Days Trip</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4">
                        <div className="card rounded-5" style={{ width: '15rem;' }}>
                            <img src="destination3.png" className="card-img-top rounded-5" alt="..."
                                style={{ height: '450px', }} />
                            <div className="card-body">
                                <pre> <strong className="card-text ">Full Europe</strong>                          $15k</pre>
                                <div className='d-flex  gap-3'>
                                    <i class="fa-regular fa-paper-plane text-start"></i><p>28 Days Trip</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


           <Container>
    {/* fixed height ki jagah min-height use karein taake content ke mutabiq div expand ho sake */}
    <div ref={scrollDivRef} className='bg-white scroll shadow-lg my-5 overflow-hidden' style={{ minHeight: '400px', width: "100%", borderRadius: '20px' }}> 
        <div className="row mx-0 align-items-center"> {/* align-items-center se text aur mobile barabar dikhengy */}
            
            {/* Left Side: Text and Buttons */}
            <div className="col-12 col-lg-6 p-4 p-lg-5 text-center text-lg-start">
                <h1 className='fw-bold'>Download the Voyanta App</h1>
                <p className='text-muted my-3'>
                    Plan your trip with ease using the Voyanta app. Book flights, 
                    manage your itinerary and get real-time updates all in one 
                    place. Download now and travel smarter.
                </p>
                
                {/* Buttons Row */}
                <Row className='g-3 justify-content-center justify-content-lg-start mt-4'>
                    {/* Google Play */}
                    <Col xs="auto">
                        <div className='d-flex bg-dark text-white rounded-3 p-2 align-items-center' style={{ cursor: 'pointer', minWidth: '160px' }}>
                            <img style={{ width: 35 }} src="playstore.png" alt="Play Store" />
                            <div className='ps-2'>
                                <span style={{ fontSize: '10px', display: 'block' }}>Get it on</span>
                                <h6 className='mb-0'>Google Play</h6>
                            </div>
                        </div>
                    </Col>
                    
                    {/* App Store */}
                    <Col xs="auto">
                        <div className='d-flex bg-dark text-white rounded-3 p-2 align-items-center' style={{ cursor: 'pointer', minWidth: '160px' }}>
                            <img style={{ width: 35 }} src="iphone.png" alt="App Store" />
                            <div className='ps-2'>
                                <span style={{ fontSize: '10px', display: 'block' }}>Available on</span>
                                <h6 className='mb-0'>App Store</h6>
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>

            {/* Right Side: Image */}
            <div className="col-12 col-lg-6 text-center mt-4 mt-lg-0">
                <img 
                    src="mobile.png" 
                    className='img-fluid' 
                    alt="Mobile App" 
                    style={{ 
                        maxHeight: '450px', 
                        objectFit: 'contain',
                        marginBottom: '-20px' // Agar image ko thora container ke sath touch karna ho
                    }} 
                />
            </div>
        </div>
    </div>
</Container>
        </>

    )
}

export default Herosection