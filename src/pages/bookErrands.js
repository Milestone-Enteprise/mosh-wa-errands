import React from "react";
import styles from '../styles/bookerrands.module.css'

import { services } from "../data/services";
import { saveBooking,generateBookingId} from "../data/bookingData";



function Errands(){
  const [formData, setFormData] = React.useState({
    fullName: "",
    phone: "",
    service: "",
    pickup: "",
    destination: "",
    date: "",
    description: ""
  });

const [submitted, setSubmitted] = React.useState(false);

React.useEffect(()=>{
    localStorage.setItem('errand',formData)
},[formData])





  

const selectedService = services.find((item) => {
  return item.taskType === formData.service;
});

const estimatedPrice = selectedService
  ? selectedService.price
  : 0;


  // Handle input changes
  function handleChange(event) {

    const { name, value } = event.target;

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }));

  }

  // Handle form submission
async function handleSubmit(event) {
    event.preventDefault();

    try{
    if (!selectedService) {
      return;
    }

    await postBooking();

    const booked=[{
        id: generateBookingId(),
        errand: selectedService.taskType,
        pickUp:formData.pickup,
        destination:formData.destination,
        price: estimatedPrice,
        description:formData.description,
        status:'confirmed',
    }]
    saveBooking(booked);
    setSubmitted(true);

}catch(error){
     alert (error)
   }
}

 async function postBooking(){

       const id = generateBookingId();
        const errand = selectedService.taskType;
        const name = formData.fullName;
        const phone = formData.phone;
        const pickUp =formData.pickup;
        const destination =formData.destination;
        const description =formData.description;  
    try{
        const response = await fetch("http://localhost:6508/api/bookederrand",{
            method:'POST',
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${localStorage.getItem('token')}`,
            },
            body: JSON.stringify({id,errand,name,phone,pickUp,destination,description})
        })
        if(!response.ok){
            throw new Error('the booking was not sent');

        }
        const feedback = await response.json();
        console.log(feedback.message);
    }catch(error){
        throw Error(error);
    }
}


  // Booking confirmation
 if (submitted) {

    return (
      <section className={styles.bookingsuccess}>

        <h1>Booking Submitted!</h1>

        <p>
          Thank you, {formData.fullName}.
          Your errand request has been received.
        </p>

        <div className={styles.bookingsummary}>

          <h3>Booking Summary</h3>

          <p>Service: {formData.service}</p>

          <p>Pickup: {formData.pickup}</p>

          <p>Destination: {formData.destination}</p>

          <p>Date: {formData.date}</p>

          <h3>
            Estimated Fee: KSh {estimatedPrice}
          </h3>

        </div>

        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              fullName: "",
              phone: "",
              service: "",
              pickup: "",
              destination: "",
              date: "",
              description: ""
            });
          }}
        >
          Make Another Booking
        </button>

      </section>
    );

  }
      return(
  <section className={styles.bookingLayout}>
        <aside className={styles.intro}>
            <span className={styles.eyebrow}>
                SIMPLE. FAST. RELIABLE.
            </span>

            <h1>
                Your errands,
                <span> handled with care.</span>
            </h1>

            <p>
                Get more done without the hassle.
                Tell us what you need, and let us
                take care of the rest.
            </p>

            <div className={styles.benefits}>
                <div>✓ Reliable errand assistance</div>
                <div>✓ Convenient booking process</div>
                <div>✓ Dedicated customer support</div>
            </div>

            <div className={styles.support}>
                <span>NEED ASSISTANCE?</span>
                <h3>We're here to help.</h3>
                <p>Book your errand and we'll guide you through the process.</p>
            </div>
        </aside>

        <div className={styles.formCard}>

            <div className={styles.formHeading}>
                <h1>Book Your Errand</h1>
                <p>Provide the details below to get started.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label>Type of Errand</label>
                    <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    >
                    <option value="">Select a service</option>
                    {services.map((item) => (
                        <option key={item.id} value={item.taskType}>
                        {item.taskType}
                        </option>
                    ))}

                    </select>
                </div>
                <div className={styles.formGroup}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        value={formData.fullName}
                        name="fullName"
                        minLength={4}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Phone number</label>
                    <input
                        type="tel"
                        value={formData.phone}
                        name="phone"
                        minLength={10}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Errands Location</label>
                    <input
                        type="text"
                        value={formData.pickup}
                        name="pickup"
                        onChange={handleChange}
                        placeholder="Enter the location for the Errand"
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Destination</label>
                    <input
                        type="text"
                        value={formData.destination}
                        name='destination'
                        onChange={handleChange}
                        placeholder="Where should we deliver?"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Preferred Date & Time</label>
                    <input type="datetime-local" 
                        value={formData.date}
                        name="date"
                        onChange={handleChange}
                    required />
                </div>

                <div className={styles.formGroup}>
                    <label>Errand Description</label>
                    <textarea
                        rows="5"
                        value={formData.description}
                        name="description"
                        onChange={handleChange}
                        placeholder="Tell us more about your errand..."
                        required
                    />
                </div>

                <div className={styles.price}>
                    <div>
                        <span>Estimated starting fee</span>
                        <h2>{estimatedPrice}</h2>
                    </div>
                    <span className={styles.priceLabel}>
                        Starting price
                    </span>
                </div>

                <button type="submit">
                    Confirm Booking <span>→</span>
                </button>

                <p className={styles.terms}>
                    By booking, you agree to our terms of service.
                </p>

            </form>
        </div>

    </section>
    )

 
}



export default Errands;