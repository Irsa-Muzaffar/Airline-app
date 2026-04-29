import React from 'react'
import '../App.css';
import Heading from '../component/Heading';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Last from '../component/Last';

export default function Visas() {

  const navigate = useNavigate();

  const picAll = [
    { src: '/images/umarah.jpg', cont: 'UMRAH VISA', text: <b>UMRAH</b>, details: '/umarahjourney' },
    { src: '/images/uae.jpg', cont: 'UAE VISA', text: <b>UAE</b>, details: '/UAE' },
    { src: '/images/baku.jpg', cont: 'BAKU VISA', text: <b>BAKU</b>, details: '/baku' },
  ];


  const collection = [
    {
      src: '/images/girl.jpg', name: 'Khadija Rehman', massege: 'Alhamdulillah, Voyanta handled my Umrah visa so smoothly I didn’t have to worry at all.'
    },
    {
      src: '/images/girl2.jpg', name: 'Usman Tariq', massege: 'My Umrah visa process was quick and stress-free thanks to the professional team at Voyanta.'
    },
    {
      src: '/images/girl3.jpg', name: 'Sana Ahmed', massege: 'I got my UAE tourist visa within 2 days with full support from Voyanta’s helpful staff.'
    },
    {
      src: '/images/girl4.jpg', name: 'Ali Murtaza', massege: 'Voyanta made my Dubai trip possible by guiding me through the visa steps so easily.'
    },
    {
      src: '/images/girl8.png', name: 'Hira Shah', massege: 'My Baku visa was processed fast and without any errors, all thanks to Voyanta.'
    },
    {
      src: '/images/girl7.jpg', name: 'Bilal Hussain', massege: 'From visa to travel tips for Baku, Voyanta gave me full support and confidence.'
    },
    {
      src: '/images/girl6.jpg', name: 'Ayesha Khan', massege: 'I loved how easy and professional the Baku visa process was with Voyanta’s help.'
    },
    {
      src: '/images/girl5.png', name: 'Zain Ali', massege: 'Voyanta made my Umrah preparation simple and guided me like family through the visa work.', borderRadius: '10%'
    },
    {
      src: '/images/girl9.jpg', name: 'Mahnoor Iqbal', massege: 'Getting a UAE visa felt effortless with Voyanta’s clear instructions and fast follow-up.'
    },
  ];


  const pakeges = [
    {
      head: 'Experience a Seamless Spiritual Journey with Our Umrah Visa Assistance',
      para: 'At Voyanta, we understand that your Umrah journey is a deeply spiritual and personal experience. That’s why we offer dedicated visa assistance designed to make the entire process smooth and worry-free. From helping you prepare the necessary documents to guiding you through the application steps, our expert team ensures your Umrah visa is processed quickly and accurately. With our seamless support, you can focus entirely on your spiritual preparations and leave the paperwork and formalities to us. Trust Voyanta to make your sacred journey as peaceful and hassle-free as possible.',
      btn: 'Apply for UMRAH Visa ',
      src: '/images/khanakaba.jpg',
    },
    {
      head: 'Discover UAE Hassle-Free with Our Fast and Simple Visa Service',
      para: 'Planning your trip to the UAE? Let Voyanta take the stress out of the visa process with our fast and simple visa service. We guide you through every step, from gathering the required documents to submitting your application efficiently. Our experienced team ensures that your UAE visa is processed quickly, so you can focus on exploring the vibrant cities, stunning architecture, and exciting attractions without any delays. With Voyanta’s hassle-free visa assistance, your dream trip to the UAE is just a few easy steps away.',
      btn: 'Apply for UAE Visa ',
      src: '/images/dubai.jpg'
    },
    {
      head: 'Discover UAE Hassle-Free with Our Fast and Simple Visa Service',
      para: 'Embark on your UAE adventure without any visa hassles. At Voyanta, we offer a fast and simple visa service designed to make your travel preparations smooth and effortless. Our expert team handles all the paperwork and guides you step-by-step, ensuring your visa is processed quickly and accurately. Whether youre visiting Dubai’s iconic landmarks or exploring Abu Dhabi’s cultural gems, our hassle-free visa assistance lets you focus on enjoying every moment of your trip. Discover the UAE with confidence and ease—Voyanta is here to make it happen.',
      btn: 'Apply for BAKU Visa ',
      src: '/images/bakuvisa.jpg',
    },
  ];




  return (

    <>
      <Heading />
      <div
        style={{
          position: "relative",
          height: "650px",
          width: "100%",
          backgroundImage: "url('/images/visa.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
          }}
        ></div>
        <div
          style={{
            position: "relative",
            zIndex: 1,
            color: "white",
            textAlign: "center",
            paddingTop: "300px",
            color: 'white'
          }}
        >
          <h1 className='text-white'>Speed up your Visa process</h1>
          <p className='text-white' style={{ fontSize: "700" }}>Accelerate your visa process with expert guidance and hassle-free <br /> documentation support.</p>
        </div>
      </div>





      <Container className="my-5">
        <Row>
          {picAll.map((item, index) => (
            <Col key={index} lg={4} md={12}>
              <div style={{ position: "relative", gap: '3px' }}>

                {/* Background Image */}
                <div

                  onClick={() => navigate(item.details)}
                  style={{
                    height: "450px",
                    width: "100%",
                    backgroundImage: `url(${item.src})`,
                    borderRadius: '15px',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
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
                      backgroundColor: "rgba(48, 42, 42, 0.5)",
                      borderRadius: '15px',
                    }}
                  ></div>

                  {/* Content */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 1,
                      color: "white",
                      textAlign: "center",
                      paddingTop: "250px",
                      fontSize: '800',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                  >
                    <h3 ><b style={{ color: "white" }}>    {item.text}</b></h3>
                  </div>
                </div>

                <button
                  className="hi"
                  onClick={() => navigate(item.details)}
                >
                  <h3>{item.cont}</h3>
                </button>

              </div>
            </Col>
          ))}
        </Row>
      </Container>






      <div className='text-center '>
        <h1 className='mt-5'>Your hassle-free travel partner</h1>
        <h3 className='my-3'>Travel stories from our travellers</h3>
      </div>
      <Container>
        <Row>
          {collection.map((item, index) => (
            <Col key={index} md={4} className="mb-4">
              <div
                className="sha p-3 px-3 py-3"
                style={{ width: "100%", backgroundColor: '#d6eaf94d', }}
              >
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={item.src}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                  />
                  <span className="fw-bold">{item.name}</span>
                </div>

                <p className="mt-2 mb-0 fw-bold text-start">{item.massege}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>




<Container>
  <Row className="my-5">
    {pakeges.map((item, index) => (
      <Col key={index} lg={12} className="mb-5 shadow-sm rounded border-0 overflow-hidden">
        {/* Responsive Header */}
        <div style={{ backgroundColor: "#014A82", color: "white", padding: "15px 20px" }}>
          <h4 className="mb-0 text-white">{item.head}</h4>
        </div>

        {/* Body */}
        <Row className="align-items-center p-3 p-md-4">
          {/* Text: Order change for mobile (text first, image second) */}
          <Col lg={7} md={12} className="order-2 order-lg-1 mt-4 mt-lg-0">
            <p className="text-muted" style={{ lineHeight: "1.8", fontSize: "1.05rem" }}>
              {item.para}
            </p>
            <button className="btn btn-primary btn-lg mt-3">{item.btn}</button>
          </Col>

          {/* Image */}
          <Col lg={5} md={12} className="order-1 order-lg-2 text-center">
            <img
              src={item.src}
              alt="visa"
              className="img-fluid rounded-4 shadow"
              style={{ maxHeight: "350px", width: "100%", objectFit: "cover" }}
            />
          </Col>
        </Row>
      </Col>
    ))}
  </Row>
</Container>


      <Last />
    </>
  )
}
