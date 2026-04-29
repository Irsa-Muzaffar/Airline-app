
import React from 'react'
import Heading from '../component/Heading'
import { Container, Col, Row, } from 'react-bootstrap'
import CanadaCards from '../component/CanadaCards';
import Last from '../component/Last';


export default function Canada() {
  return (
    <>
      <Heading />
      <div
        style={{
          position: "relative",
          height: "650px",
          width: "100%",
          backgroundImage: `url('/images/new-york.jpg')`,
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
          <h1 className='text-center ' style={{ color: '#b19898ff' }}>USA & CANADA TOURS </h1>
        </div>
      </div>

      <Container>
        <Row className='d-flex justify-content-center align-items-center'>
          <Col lg={7} className='mx-auto'>
            <p className='text-center mt-4'>
              Explore the diverse wonders of North America with unforgettable tours across the USA and Canada. From the bustling cities of New York to the natural beauty of the Grand Canyon and Niagara Falls, every journey offers iconic landmarks and rich cultural experiences. Whether you're chasing big-city energy or serene landscapes, these tours have it all.

            </p>
          </Col>
        </Row>


        <Row>
          <h1 className='text-center my-3'>Trending Europe Tours</h1>
        </Row>

        <CanadaCards />

      </Container >




      <Container>
        <Row className="align-items-center mt-5">

          {/* LEFT: Text */}
          <Col lg={7} md={12}>
            <h1>USA and Canada at a glance</h1>

            <p>
              From the sun-kissed coasts of California to the majestic peaks of the Canadian Rockies,
              the USA and Canada offer a rich blend of natural beauty, iconic cities, and cultural wonders.
              Whether you're exploring the vibrant streets of New York or savoring maple delights in Quebec,
              every journey is a mix of adventure and comfort. With Voyanta’s curated tours, discover North
              America like never before—effortlessly, affordably, and unforgettable.
            </p>

            {/* Row 1 */}
            <Row className="stats-row mt-5 ">
              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }}>Largest Country</h1>
                <h3 className='stat-item'>Canada</h3>
              </Col>

              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }} > Smallest Country</h1>
                <h3 className="stat-item">United States </h3>
              </Col>
            </Row>

            <Row className="stats-row mt-5">
              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }}>Most Visited Country</h1>
                <h3 className="stat-item">United States</h3>
              </Col>

              <Col md={6} className="text-center">
                <h1 style={{ fontSize: '20px' }}>Most Visited City</h1>
                <h3 className="stat-item">New York</h3>
              </Col>
            </Row>



          </Col>

          {/* RIGHT: Image */}
          <Col lg={5} md={12} className="text-end">
            <img
              src="/images/usa.jpg"
              alt=""
              className="img-fluid rounded"
              style={{ height: "550px", objectFit: "cover", width: '90%' }}
            />
          </Col>

        </Row>
      </Container>


      <div className='mt-5 text-center '>
        <h1 className='py-3' style={{ backgroundColor: '#00347c', color: 'white', width: '100%' }}>
          Most Trending Museums in USA and Canada
        </h1>
      </div>

      <Container>
        <Row className="g-4 my-5">

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>United States</p>
              <h3>Metropolitan  Museum</h3>
              <p>
                One of the most iconic museums in the world, The Met features over 2 million works of art spanning 5,000 years. From ancient Egyptian relics to European classics, it's a must-visit for art and culture lovers.              </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Canada</p>
              <h3>Royal Ontario Museum</h3>
              <p>
                The largest and most visited museum in Canada, ROM offers a mix of natural history and world cultures. Highlights include dinosaur fossils, ancient artifacts, and stunning exhibitions from around the globe.              </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>United States</p>
              <h3>National Museum</h3>
              <p>
                Part of the Smithsonian, this museum is famous for its vast exhibits on life, earth, and space. With treasures like the Hope Diamond, giant dinosaur skeletons, and hands-on science displays, it’s perfect for all ages.              </p>
            </div>
          </Col>

        </Row>
      </Container>



      <div className='mt-5 text-center '>
        <h1 className='py-3' style={{ backgroundColor: '#00347c', color: 'white', width: '100%' }}>
          Most Trending Food in USA and Canada
        </h1>
      </div>

      <Container>
        <Row className="g-4 my-5">

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>United States</p>
              <h3>Hamburger</h3>
              <p>
                An American classic, the hamburger features a grilled beef patty nestled in a soft bun, often accompanied by cheese, lettuce, tomato, and condiments. It's a staple of American cuisine and a symbol of fast food culture.            </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Canada</p>
              <h3>Poutine</h3>
              <p>
                Originating from Quebec, poutine consists of crispy French fries topped with squeaky cheese curds and smothered in rich brown gravy. This indulgent dish has become a national favorite across Canada.      </p>
            </div>
          </Col>

          <Col lg={4} md={12} sm={12}>
            <div className="museum shadow-lg h-100 d-flex flex-column text-start p-3">
              <p>Canada </p>
              <h3> Butter Tarts </h3>
              <p>
                A quintessential Canadian dessert, butter tarts are flaky pastry shells filled with a sweet, buttery mixture of sugar, syrup, and eggs. Often enhanced with raisins or pecans, they offer a delightful balance of gooey and crisp textures.  </p>
            </div>
          </Col>

        </Row>
      </Container>
      <Last />


    </>
  );
}




