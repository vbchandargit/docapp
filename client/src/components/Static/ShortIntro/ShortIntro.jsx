import React from 'react'
import './ShortIntro.css'
import IntroHos from '../../../assets/IntroImage.jpg'

const ShortIntro = () => {
  return (
    <>
    <div className="intro-container">
        <div className='row'>
            <div className='col-md-6 img-container'>
                <img src={IntroHos} alt="Hospital IntroImage" className='introhos' />
            </div>
            <div className='col-md-5 info-container'>
                <h1>Hospital Angeles</h1>
                <h5>Be sure and take the cure </h5>
                <p>A hospital is a place where people go when they are ill or injured to receive medical care. Hospitals are fitted with doctors, nurses, and medical staff who collaborate to offer treatment to patients. Hospitals include numerous departments, including emergency care, operation rooms, and rooms for patients to stay in while recovering.</p>
                <p> There are many different types of hospitals. Some hospitals offer general care for common illnesses, whereas others specialise in treating specific conditions such as heart disease or cancer. Hospitals also offer essential services such as immunisations, check-ups, and health advice to help patients stay healthy. A hospital’s main goal is to heal and make them better. It is a location where doctors and nurses work tirelessly to help people recover from illnesses or injuries. Cleanliness and hygiene are vital in hospitals to avoid the spread of germs and illnesses.</p>
            </div>
        </div>
    </div> 
    </>
  )
}

export default ShortIntro
