
import React from 'react'

export default function Service(props) {
  return (
   <div className="container my-5">
            <h1 className="d-flex justify-content-center mt-5">
               {props.h1}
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
  )
}

