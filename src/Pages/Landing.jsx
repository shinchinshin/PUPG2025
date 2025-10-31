import React from "react";
import "tailwindcss";
import Logo from "../img/Logo.png";

function Landing() {
  return (
    <div
      class="h-screen w-screen content-center bg-cover bg-blue-100 bg-blend-overlay ]"
      style={{ backgroundImage: 'url("/utmb.png")' }}
      // style='background-image: url("/utmb.png")'
    >
      {/* <img src={utmb} /> */}

      <div class=" flex flex-col content-center justify-center  text-black">
        <div class="font-sans text-2xl">Road to</div>
        <div class=" w-[30%] mx-auto justify-center">
          <img src={Logo} />
        </div>
        <div></div>
      </div>
    </div>
  );
}

//console.log(Logo);

export default Landing;
