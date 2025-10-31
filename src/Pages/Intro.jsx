import React from "react";
import "tailwindcss";

function Intro() {
  return (
    <div
      class="h-screen w-screen content-center bg-cover bg-center bg-blue-500 bg-blend-multiply"
      style={{ backgroundImage: 'url("/hilight.gif")' }}
    >
      <div class="flex flex-colcontent-center justify-center text-white text-2xl">
        <div class="font-body w-3xl">
          บันทึกประสบการณ์ของคนพยายามวิ่งๆ เลิกๆ มาหลายรอบ
          <br /> อยู่ๆ ก็ดำริอยากจะไป UTMB ให้ได้ก่อน 40
          <br />
          เลยลองมา visualize ดูว่าไองานที่เราวิ่งไป ถ้าเทียบกับงาน Major
          <br />
          แล้วมันจะขนาดไหน
        </div>
      </div>
    </div>
  );
}

//console.log(Logo);

export default Intro;
