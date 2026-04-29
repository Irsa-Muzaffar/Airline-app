import React from 'react'
import Heading from '../component/Heading'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/esm/Row';
import Service from '../component/Service'
import WhoWe from '../component/whoWe'
import Our from '../component/Our';
import FormComponent from '../component/FormComponent';
import Last from '../component/Last';

export default function AboutUs() {
  return (
    <>
      <Heading />
      <div
        style={{
          position: "relative",
          height: "650px",
          width: "100%",
          backgroundImage: "url('/images/about.png')",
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
            backgroundColor: "rgba(0, 0, 0, 0.5)",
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
          <h1 className='text-white'>Who we are ?</h1>
          <h4>The world's most traveled agency, trusted by explorers across every continent</h4>
        </div>
      </div>

      <Container>
       <Row className='text-center mt-5'>
        <p>
          Voyanta is a leading travel agency committed to making your journeys effortless and enjoyable. We offer a <br />
           wide range of travel solutions including flights, bus bookings, and curated travel experiences. With a focus <br />
            on trust, convenience, and customer satisfaction, we help you explore the world with confidence.
        </p>
       </Row>
      </Container>

      <Service h1='What  we offer ?'/>

      <WhoWe/>
      <Our/>
      <FormComponent/>
      <Last/>
      
    </>
  )
}
