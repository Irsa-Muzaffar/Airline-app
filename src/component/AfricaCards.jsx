import React from 'react'
import { Card,Col,Button, Row,} from 'react-bootstrap'


export default function AmericaCards() {
    return (
        <>
            <Row>
                <Col>
                    <Card className="tour-card ">
                        {/* Image Section */}
                        <div className="image-wrapper">
                            <Card.Img variant="top" src='/images/suadiarab.jpg' />

                            <div className="discount-badge">
                                Save up to PKR 90,000
                            </div>
                        </div>

                        {/* Card Body */}
                        <Card.Body>
                            {/* Rating */}
                            <div className="rating">
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star-half-stroke" style={{ color: '#FFD43B' }} ></i>
                            </div>

                            <Card.Title>
                                <small>Trending Tour – Voyanta Special</small>
                            </Card.Title>
                            <p className="subtitle">European Highlights</p>

                            {/* Icons Row */}
                            <div className="info-row">
                                <span><i class="fa-regular fa-calendar"></i>10 Date</span>
                                <span><i class="fa-regular fa-paper-plane"></i>12 Cities</span>
                                <span><i class="fa-regular fa-flag"></i>6 Country</span>
                            </div>

                            <p className="tour-route">
                                10-Day Europe Discovery: Paris to Prague
                            </p>

                            {/* Buttons */}
                            <div className="btn-group-custom mt-4">
                                <Button variant="primary">Add to favourites</Button>
                                <Button variant="outline-primary">Save for Later</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>





                <Col>
                    <Card className="tour-card">
                        {/* Image Section */}
                        <div className="image-wrapper">
                            <Card.Img variant="top" src='/images/egypt.jpg' />

                            <div className="discount-badge">
                                Save up to PKR 78,000
                            </div>
                        </div>

                        {/* Card Body */}
                        <Card.Body>
                            {/* Rating */}
                            <div className="rating">
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star-half-stroke" style={{ color: '#FFD43B' }} ></i>
                            </div>

                            <Card.Title>
                                <small> Britain Tour – Voyanta Exclusive</small>
                            </Card.Title>
                            <p className="subtitle">Best of Britain</p>

                            {/* Icons Row */}
                            <div className="info-row">
                                <span><i class="fa-regular fa-calendar"></i>6 Date</span>
                                <span><i class="fa-regular fa-paper-plane"></i>4 Cities</span>
                                <span><i class="fa-regular fa-flag"></i>1 Country</span>
                            </div>

                            <p className="tour-route">
                                7-Day Guided Tour: London to Edinburgh
                            </p>

                            {/* Buttons */}
                            <div className="btn-group-custom mt-4">
                                <Button variant="primary">Add to favourites</Button>
                                <Button variant="outline-primary">Save for Later</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>


                <Col>
                    <Card className="tour-card">
                        {/* Image Section */}
                        <div className="image-wrapper">
                            <Card.Img variant="top" src='/images/shadi.jpg' />

                            <div className="discount-badge">
                                Save up to PKR 60,000
                            </div>
                        </div>

                        {/* Card Body */}
                        <Card.Body>
                            {/* Rating */}
                            <div className="rating">
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star-half-stroke" style={{ color: '#FFD43B' }} ></i>
                            </div>

                            <Card.Title>
                                <small>Switzerland – Nature Escape</small>
                            </Card.Title>
                            <p className="subtitle">Alpine Wonders</p>

                            {/* Icons Row */}
                            <div className="info-row">
                                <span><i class="fa-regular fa-calendar"></i>7 Date</span>
                                <span><i class="fa-regular fa-paper-plane"></i>6 Cities</span>
                                <span><i class="fa-regular fa-flag"></i>1 Country</span>
                            </div>

                            <p className="tour-route">
                                6-Day Tour: Zurich, Lucerne & Interlaken
                            </p>

                            {/* Buttons */}
                            <div className="btn-group-custom">
                                <Button variant="primary">Add to favourites</Button>
                                <Button variant="outline-primary">Save for Later</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>


                <Col>
                    <Card className="tour-card">
                        {/* Image Section */}
                        <div className="image-wrapper">
                            <Card.Img variant="top" src='/images/buliding.jpg' />

                            <div className="discount-badge">
                                Save up to PKR 48,000
                            </div>
                        </div>

                        {/* Card Body */}
                        <Card.Body>
                            {/* Rating */}
                            <div className="rating">
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star" style={{ color: '#FFD43B' }}></i>
                                <i class="fa-solid fa-star-half-stroke" style={{ color: '#FFD43B' }} ></i>
                            </div>

                            <Card.Title>
                                <small>Italy – Cultural Journey</small>
                            </Card.Title>
                            <p className="subtitle">Italian Treasures</p>

                            {/* Icons Row */}
                            <div className="info-row">
                                <span><i class="fa-regular fa-calendar"></i>8 Date</span>
                                <span><i class="fa-regular fa-paper-plane"></i>7 Cities</span>
                                <span><i class="fa-regular fa-flag"></i>1 Country</span>
                            </div>

                            <p className="tour-route">
                                8-Day Tour: Venice, Florence & Rome
                            </p>

                            {/* Buttons */}
                            <div className="btn-group-custom">
                                <Button variant="primary">Add to favourites</Button>
                                <Button variant="outline-primary">Save for Later</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </>
    )
}
