import React from 'react'
import Heading from '../component/Heading';
import { Container, Col, Row, } from 'react-bootstrap';
import AmericaCards from '../component/AmericaCards';
import Last from '../component/Last';


export default function America() {
  return (
    <>
      <Heading />
      <div
        style={{
          position: "relative",
          height: "650px",
          width: "100%",
          backgroundImage: `url('/images/latin.jpg')`,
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
          <h1 className='text-center ' style={{ color: '#b19898ff' }}>Latin America Tours</h1>
        </div>
      </div>

      <Container>
        <Row className='d-flex justify-content-center align-items-center'>
          <Col lg={7} className='mx-auto'>
            <p className='text-center mt-4'>
              From the ancient ruins of Peru to the beaches of Brazil and the vibrant streets of Mexico, Latin America is a region bursting with color, culture, and adventure. Whether you're exploring lush rainforests, colonial cities, or sipping local coffee in mountain villages, every destination offers a rich blend of history and heart.
            </p>
          </Col>
        </Row>


        <Row>
          <h1 className='text-center my-3'>Trending Latin America Tours</h1>
        </Row>

        <AmericaCards />

      </Container >




      <Container>
        <Row className="align-items-center mt-5">

          {/* LEFT: Text */}
          <Col lg={7} md={12}>
            <h1>Latin America at a glance</h1>

            <p>
              Latin America is a land of contrasts — from the misty peaks of Machu Picchu to the vibrant rhythms of Rio. This region is rich in history, culture, and natural beauty. Travelers can explore ancient civilizations, trek through tropical rainforests, dance to lively music in colonial plazas, and unwind on sun-kissed beaches. Every journey here is an unforgettable adventure full of passion, flavor, and color.
            </p>

            {/* Row 1 */}
            <Row className="stats-row mt-5 ">
              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }}>Largest Country</h1>
                <h3 className='stat-item'>Brazil</h3>
              </Col>

              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }} > Smallest Country</h1>
                <h3 className="stat-item"> El Salvador </h3>
              </Col>
            </Row>

            <Row className="stats-row mt-5">
              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }}>Most Visited Country</h1>
                <h3 className="stat-item">Mexico</h3>
              </Col>

              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }}>Most Visited City</h1>
                <h3 className="stat-item"> Mexico</h3>
              </Col>
            </Row>



          </Col>

          {/* RIGHT: Image */}
          <Col lg={5} md={12} className="text-end">
            <img
              src="/images/admi.jpg"
              alt=""
              className="img-fluid rounded"
              style={{ height: "550px", objectFit: "cover", width: '90%' }}
            />
          </Col>

        </Row>
      </Container>


      <div className='mt-5 text-center '>
        <h1 className='py-3' style={{ backgroundColor: '#00347c', color: 'white', width: '100%' }}>
          Most Trending Museums in Latin Ameica
        </h1>
      </div>

      <Container>
        <Row className="g-4 my-5">

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Mexico</p>
              <h3>Anthropology Museum </h3>
              <p>
                Mexico's premier museum with vast archaeological and anthropological collections, including the iconic Aztec Sun Stone. In 2024, it saw record-breaking attendance of over 3 million visitors.  </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Brazil</p>
              <h3>Inhotim Museum</h3>
              <p>
                The largest and most visited museum in Canada, ROM offers a mix of natural history and world cultures. Highlights include dinosaur fossils, ancient artifacts, and stunning exhibitions from around the globe.              </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Argentina</p>
              <h3>MALBA Museum</h3>
              <p>
                Part of the Smithsonian, this museum is famous for its vast exhibits on life, earth, and space. With treasures like the Hope Diamond, giant dinosaur skeletons, and hands-on science displays, it’s perfect for all ages.   </p>
            </div>
          </Col>

        </Row>
      </Container>



      <div className='mt-5 text-center '>
        <h1 className='py-3' style={{ backgroundColor: '#00347c', color: 'white', width: '100%' }}>
          Most Trending Food in Latin America
        </h1>
      </div>

      <Container>
        <Row className="g-4 my-5">

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Mexico</p>
              <h3>Tacos al Pastor</h3>
              <p>
                An American classic, the hamburger features a grilled beef patty nestled in a soft bun, often accompanied by cheese, lettuce, tomato, and condiments. It's a staple of American cuisine and a symbol of fast food culture.                     </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Brazil</p>
              <h3>Feijoada</h3>
              <p>
                Brazil’s iconic black bean stew, slow-cooked with various cuts of pork like sausage and ribs. Served with rice, collard greens, and orange slices, it’s a hearty and satisfying traditional meal.                   </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Argentina </p>
              <h3> Empanadas </h3>
              <p>
                Flaky pastries filled with savory mixtures such as seasoned beef, cheese, or vegetables. These hand-held snacks are deeply rooted in Argentine culture and enjoyed at any time of day. </p>
            </div>
          </Col>

        </Row>
      </Container>
      <Last/>


    </>
  );
}





