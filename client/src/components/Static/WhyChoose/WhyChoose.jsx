import React from 'react'
import './WhyChoose.css'
import image1 from '../../../assets/whyus1.jpg'
import image2 from '../../../assets/whyus2.png'
import image3 from '../../../assets/whyus3.jpg'

const WhyChoose = () => {
  return (
    <>
      <h1 className='text-center mt-5'> Why choose us? </h1>
      <div className='row why-container'>
        <div className='col-md-3'>
            <img src={image1} alt="image 1" width={'100%'}/>
            <h2> Personalized Excellence</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis debitis unde maiores suscipit alias blanditiis maxime quaerat rem. Ab voluptates suscipit, quos sunt, ullam voluptatibus iusto nobis consequuntur beatae optio, deleniti debitis qui sed ad. Fugiat nobis repellendus atque tenetur recusandae mollitia, magnam corrupti officia maiores assumenda praesentium quisquam nihil dignissimos ipsum?</p>
        </div>
        <div className='col-md-3'>
            <img src={image2} alt="image 2" width={'100%'}/>
            <h2> Trusted Care </h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis debitis unde maiores suscipit alias blanditiis maxime quaerat rem. Ab voluptates suscipit, quos sunt, ullam voluptatibus iusto nobis consequuntur beatae optio, deleniti debitis qui sed ad. Fugiat nobis repellendus atque tenetur recusandae mollitia, magnam corrupti officia maiores assumenda praesentium quisquam nihil dignissimos ipsum?</p>
        </div>
        <div className='col-md-3'>
            <img src={image3} alt="image 3" width={'100%'}/>
            <h2> Empowering Wellness</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis debitis unde maiores suscipit alias blanditiis maxime quaerat rem. Ab voluptates suscipit, quos sunt, ullam voluptatibus iusto nobis consequuntur beatae optio, deleniti debitis qui sed ad. Fugiat nobis repellendus atque tenetur recusandae mollitia, magnam corrupti officia maiores assumenda praesentium quisquam nihil dignissimos ipsum?</p>
        </div>
      </div>
    </>
  )
}

export default WhyChoose
