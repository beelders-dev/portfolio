import React from "react";
import Button from "./buttons/button";

const Hero = () => {
  return (
    <div>
      <Name />
      <Button link="/projects">View my Work</Button>
    </div>
  );
};

export default Hero;





const Name = () => {
  return (
    <div>Hi! I'm Michael Uy</div>
  )
}


