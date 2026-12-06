import React from 'react';

import ServiceCard from '../components/serviceCard'
import { getBooking } from '../data/bookingData';
import {useNavigate} from 'react-router-dom'

function Home() {
  const [services,setService] = React.useState([]);
   React.useEffect(()=>{
    
    async function getService(){
      try{
      const response = await fetch('http://localhost:6508/api/services');
        if(!response.ok){
          console.log('error');
        }
        const data = await response.json();
       setService(data.data)
       console.log(data.data);
    }
    catch{
      throw new Error('the server failed to provide a response')
    }
  }

    getService()
  },[])

console.log(getBooking())


  const navigate = useNavigate()


  return (
    <div>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-label">
            YOUR TIME MATTERS
          </span>

          <h1>
            Your Everyday Errands,
            <span> Handled With Care.</span>
          </h1>

          <p>
            From shopping to parcel delivery,
            we help you complete everyday tasks
            conveniently and reliably.
          </p>

          <div className="hero-buttons">

            <button type="button" className="primary-btn" onClick={()=>
              navigate('/BookErrand')
            }>
              Book an Errand
            </button>

            <button type="button" className="secondary-btn">
              Explore Services
            </button>

          </div>

          <div className="hero-stats">

            <div>
              <h2>24/7</h2>
              <p>Booking access</p>
            </div>

            <div>
              <h2>4+</h2>
              <p>Service categories</p>
            </div>

            <div>
              <h2>100%</h2>
              <p>Customer focused</p>
            </div>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh groceries ready for shopping"
          />

        </div>

      </section>


      {/* SERVICES SECTION */}

      <section className="services-section">

        <div className="section-heading">

          <span>WHAT WE DO</span>

          <h2>Services Designed Around You</h2>

          <p>
            Let us handle the little things while you
            focus on what matters most.
          </p>

        </div>

        <div className="services-container">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section className="how-it-works">

        <div className="section-heading">

          <span>SIMPLE PROCESS</span>

          <h2>How QuickErrands Works</h2>

        </div>

        <div className="steps-container">

          <div className="step">
            <h2>01</h2>
            <h3>Choose a Service</h3>
            <p>Select the errand you need completed.</p>
          </div>

          <div className="step">
            <h2>02</h2>
            <h3>Submit Your Request</h3>
            <p>Provide your location and task details.</p>
          </div>

          <div className="step">
            <h2>03</h2>
            <h3>Relax and Receive</h3>
            <p>Our service team handles your request.</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;