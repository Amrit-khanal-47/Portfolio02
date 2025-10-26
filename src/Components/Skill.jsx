import React from 'react'

function Skill() {
  return (
     <>
   <div className="skillwrapper">
    <div className="skillwrapper-details">


       <div className="skillwrapper-details-content">
       <div
  className="skillwrapper-details-content-img"
  style={{ backgroundImage: `url('../../skill1.png')` }}
></div>
        <h3>Product design</h3>
        <p>This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com</p>
       </div>
        <div className="skillwrapper-details-content">
       <div
  className="skillwrapper-details-content-img"
  style={{ backgroundImage: `url('../../skill2.png')` }}
></div>
        <h3>Art direction</h3>
        <p>This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com</p>
       </div>
        <div className="skillwrapper-details-content">
       <div
  className="skillwrapper-details-content-img"
  style={{ backgroundImage: `url('../../skill3.png')` }}
></div>
        <h3>Visual design</h3>
        <p>This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com</p>
       </div>


        
    </div>
   </div>
   
   </>
  )
}

export default Skill
