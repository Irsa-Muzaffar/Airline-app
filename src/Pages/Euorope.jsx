import React from 'react'
import Heading from '../component/Heading'
import { Container, Col, Row, } from 'react-bootstrap'
import Work from '../component/Card';
import Last from '../component/Last';


export default function euorope() {
    return (
        <>
            <Heading />
            <div
                style={{
                    position: "relative",
                    height: "650px",
                    width: "100%",
                    backgroundImage: `url('/images/colorful.jpg')`,
                    marginBottom: "20px",
                    backgroundSize: "cover",
                    backgroundPosition: "center",

                    overflow: "hidden",
                }}
            >
                {/* Overlay */}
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

                {/* Text */}
                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        color: "white",
                        textAlign: "center",
                        paddingTop: "300px",
                    }}
                >
                    <h1 className='text-center text-white '>Europe & Britain Tours </h1>
                </div>
            </div>

            <Container>
                <Row className='d-flex justify-content-center align-items-center'>
                    <p className='text-center mt-4'>
                        Discover the beauty of Europe with our all-in-one tour packages designed for comfort and adventure. Visit iconic cities like <br />
                        Paris, Rome, and Amsterdam while enjoying guided experiences and stress-free travel. Whether it's history, culture, or <br />
                        breathtaking scenery, your perfect European journey starts here.

                    </p>
                </Row>


                <Row>
                    <h1 className='text-center my-3'>Trending Europe Tours</h1>
                </Row>
                <Work />
            </Container >




            <Container>
                <Row className="align-items-center mt-5">

                    {/* LEFT: Text */}
                    <Col lg={7} md={12}>
                        <h1>Europe & Britain at a glance</h1>

                        <p>
                            Europe is a land of stunning landscapes, rich cultures, and timeless history.
                            <br />
                            From the smallest country, Vatican City, to the vast expanse of Russia, it
                            offers endless variety.
                            <br />
                            France is the world’s most visited country, while London stands out as a top
                            destination for its royal charm and vibrant culture.
                            <br />
                            Whether it's Italy’s art, the Alps, or Britain's scenic beauty, Europe
                            promises unforgettable experiences.
                        </p>

                        {/* Row 1 */}
                        <Row className="stats-row mt-5 ">
                            <Col md={6} className="text-center">
                                <h1 style={{ fontSize: '20px' }}>Largest Country</h1>
                                <h3 className='stat-item'>Russia</h3>
                            </Col>

                            <Col md={6} className="text-center">
                                <h1 style={{ fontSize: '20px' }} > Smallest Country</h1>
                                <h3 className="stat-item">Vatican City</h3>
                            </Col>
                        </Row>

                        <Row className="stats-row mt-5">
                            <Col md={6} className="text-center">
                                <h1 style={{ fontSize: '20px' }}>Most Visited Country</h1>
                                <h3 className="stat-item">France</h3>
                            </Col>

                            <Col md={6} className="text-center">
                                <h1 style={{ fontSize: '20px' }}>Top City</h1>
                                <h3 className="stat-item">London</h3>
                            </Col>
                        </Row>



                    </Col>

                    {/* RIGHT: Image */}
                    <Col lg={5} md={12} className="text-end">
                        <img
                            src="/images/mall.jpg"
                            alt=""
                            className="img-fluid rounded"
                            style={{ height: "550px", objectFit: "cover", width: '90%' }}
                        />
                    </Col>

                </Row>
            </Container>


            <div className='mt-5 text-center '>
                <h1 className='py-3' style={{ backgroundColor: '#00347c', color: 'white', width: '100%' }}>
                    Most Trending Museums in Europe
                </h1>
            </div>

            <Container>
                <Row className="g-4 my-5">

                    <Col lg={4} md={12} sm={12}>
                        <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
                            <p>France</p>
                            <h3>Louvre Museum</h3>
                            <p>
                                The world’s largest and most visited art museum, the Louvre houses iconic works like the Mona Lisa and Venus de Milo, blending royal history with modern architecture.
                            </p>
                        </div>
                    </Col>

                    <Col lg={4} md={12} sm={12}>
                        <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
                            <p>United Kingdom</p>
                            <h3>British Museum</h3>
                            <p>
                                A world-renowned cultural institution featuring historic treasures like the Rosetta Stone and ancient Egyptian mummies. Free to enter, it’s a must-see for history lovers.
                            </p>
                        </div>
                    </Col>

                    <Col lg={4} md={12} sm={12}>
                        <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
                            <p>Netherlands</p>
                            <h3>Van Gogh Museum</h3>
                            <p>
                                Home to the largest collection of Vincent van Gogh’s artworks, this museum offers a deep, emotional journey through the life and genius of the post-impressionist master.
                            </p>
                        </div>
                    </Col>

                </Row>
            </Container>



            <div className='mt-5 text-center '>
                <h1 className='py-3' style={{ backgroundColor: '#00347c', color: 'white', width: '100%' }}>
                    Most Trending Food in Europe
                </h1>
            </div>

            <Container>
                <Row className="g-4 my-5">

                    <Col lg={4} md={12} sm={12}>
                        <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
                            <p>Italy</p>
                            <h3>Pizza Napoletana</h3>
                            <p>
                                Originating from Naples, this wood-fired pizza features a thin, soft crust topped with fresh tomatoes, mozzarella, basil, and olive oil — a true symbol of Italian culinary tradition.   </p>
                        </div>
                    </Col>

                    <Col lg={4} md={12} sm={12}>
                        <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
                            <p>Spain</p>
                            <h3>Paella</h3>
                            <p>
                                A colorful rice dish from Valencia, traditionally cooked in a wide pan and filled with saffron-infused rice, seafood, chicken, and vegetables. It's a flavorful celebration of Spanish culture.     </p>
                        </div>
                    </Col>

                    <Col lg={4} md={12} sm={12}>
                        <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
                            <p>United Kingdom</p>
                            <h3>Fish and Chips</h3>
                            <p>
                                A British classic of battered, deep-fried fish served with thick-cut fries. Often enjoyed with tartar sauce or mushy peas, it's a beloved comfort food found across the UK.   </p>
                        </div>
                    </Col>

                </Row>
            </Container>
            <Last/>


        </>
    );
}




