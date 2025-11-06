import React from "react";

function Skill() {
  return (
    <>
      <div className="skillwrapper">
        <div className="skillwrapper-details">
          <div className="skillwrapper-details-content">
           <img  src="../../skill1.png" />
            <h3>Product design</h3>
            <p>This is a template Figma file turned into code using Anima.</p>
          </div>

          <div className="skillwrapper-details-content">
            <img  src="../../skill2.png" />
            <h3>Art direction</h3>
            <p>This is a template Figma file turned into code using Anima.</p>
          </div>

          <div className="skillwrapper-details-content">
           <img  src="../../skill3.png" />
            <h3>Visual design</h3>
            <p>This is a template Figma file turned into code using Anima.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Skill
