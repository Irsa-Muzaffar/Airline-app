import React, { useRef, useState } from 'react'; // Added useRef here
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Scroll() {
    // --- Refs fixed by importing useRef above ---
    const progressCircle = useRef(null);
    const progressContent = useRef(null);
    const appSectionRef = useRef(null);

    // const onAutoplayTimeLeft = (swiper, time, progress) => {
    //     if (progressCircle.current)
    //         progressCircle.current.style.setProperty("--progress", 1 - progress);
    //     if (progressContent.current)
    //         progressContent.current.textContent = `${Math.ceil(time / 1000)}`;
    // };

    // --- Scroll Function ---
    // const scrollToApp = (e) => {
    //     e.preventDefault();
    //     appSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    // };

    // const [show, setShow] = useState(false);

    return (
        <Container className="my-5">
            <Row className="text-center mt-5 mb-4">
                <Col>
                    <h1>Testimonials</h1>
                </Col>
            </Row>

            <Row>
                <Col
                    lg={6}
                    className="d-flex flex-column justify-content-center align-items-center"
                >
                    <h1>What Our Travelers Say</h1>
                    <p>
                        Hear from real Voyanta travelers who explored the world with us.
                        From smooth bookings to unforgettable experiences, discover why
                        our customers love planning their journeys with Voyanta.
                    </p>
                </Col>

                <Col lg={6} sm={12}>
                    <Swiper
                        spaceBetween={30}
                        centeredSlides={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        // pagination={{
                        //     clickable: true,
                        // }}
                        navigation={true}
                        /* Added Pagination and Navigation to modules */
                        modules={[Autoplay]} 
                        // onAutoplayTimeLeft={onAutoplayTimeLeft}
                        className="mySwiper"
                    >
                        {/* Slide 1 */}
                        <SwiperSlide>
                            <img
                                src="./images/girl9.jpg"
                                className="rounded-circle man"
                                alt="Mike Taylor"
                                style={{height:'20%', width:'15%'}}
                            />
                            <div className="white slip ps-4 pt-3 pb-1 shadow-sm">
                                <p className="pe-5">
                                    “On the Windows talking painted pasture yet its express
                                    parties use. Sure last upon he same as knew next. Of
                                    believed or diverted no.”
                                </p>
                                <h5>Mike taylor</h5>
                                <p>Lahore, Pakistan</p>
                            </div>
                            <div className="ps-5 ms-5 mt-2">
                                <h6>Chris Thomas</h6>
                                <p>CEO of Red Button</p>
                            </div>
                        </SwiperSlide>

                        {/* Slide 2 */}
                        <SwiperSlide>
                            <img
                                src="./images/coment.png"
                                className="rounded-circle man"
                                alt="Hashim Karadar"
                            />
                            <div className="white slip ps-4 pt-3 pb-1 shadow-sm">
                                <p className="pe-5">
                                    “Hashim is a dedicated and reliable person who approaches
                                    every task with focus and sincerity. His calm attitude and
                                    strong sense of responsibility make him a valuable team
                                    member.”
                                </p>
                                <h5>Hashim Karadar</h5>
                                <p>Pakistan</p>
                            </div>
                            <div className="ps-5 ms-5 mt-2">
                                <h6>Enemy of Zumer Yousaf</h6>
                                <p>Passionate Lawyer</p>
                            </div>
                        </SwiperSlide>

                        {/* Slide 3 */}
                        <SwiperSlide>
                            <img
                                src="./images/girl5.png"
                                className="rounded-circle man"
                                alt="Faris Ghazi"
                                style={{width:'15%', height:'20%'}}
                            />
                            <div className="white slip ps-4 pt-3 pb-1 shadow-sm">
                                <p className="pe-5">
                                    “Fariz Ghazi is a motivated and focused individual who
                                    approaches his work with dedication and responsibility. His
                                    positive attitude and willingness to learn make him a
                                    valuable presence in any team.”
                                </p>
                                <h5>Faris Ghazi</h5>
                                <p>Lahore, Pakistan</p>
                            </div>
                            <div className="ps-5 ms-5 mt-2">
                                <h6>Namal's hero</h6>
                                <p>CEO of Mafia</p>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </Col>
            </Row>
        </Container>
    );
}