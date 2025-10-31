import React from "react";
import "tailwindcss";
import mrtgif from "../img/mark-lewis-ultra-marathon.gif";

function Year() {
  return (
    <div
      class="h-screen w-screen content-center bg-cover bg-center bg-blue-200 bg-blend-overlay "
      style={{ backgroundImage: 'url("/utmb-bg.png")' }}
    >
      <div class="flex flex-col content-center justify-center text-black">
        <div className="text-5xl font-bold">เหลือเวลาอีก 6 ปีกว่า</div>
        <div className="flex justify-center py-6">
          <img src={mrtgif} />
        </div>
        <div>น่าจะได้ไปแหละ ถ้าไม่เลิกซะก่อน</div>
      </div>
    </div>
  );
}

export default Year;
