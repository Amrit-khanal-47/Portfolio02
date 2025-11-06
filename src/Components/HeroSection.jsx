import React from 'react'

function HeroSection() {
  return (
    <>
    <div className="HeroSectionwrwpper">

      <div className="HeroSectionwrwpperdetails">


        <div className="HeroSectionwrwpperdetails-content">
            <h4>Branding | Image making</h4>
            <h1>My awesome portfolio</h1>
            <p>And I made it myself! Yes. In Figma with Anima</p>
        </div>


        <div className="HeroSectionwrwpperdetails-video">
           <video autoPlay loop muted playsInline preload="auto" webkit-playsinline="true">
  <source src="../../header-video.mp4" type="video/mp4"/>
  Your browser does not support the video tag.
</video>
 
</div>


        </div>
    </div>
    </>
  )
}

export default HeroSection
