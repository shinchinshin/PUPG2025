import React, { useRef, useEffect } from "react";
import "tailwindcss";
import { styled } from "@mui/material";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import pytlogo from "../img/pyt.png";

function Map() {
  const HtmlTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))(({ theme }) => ({
    // 3. Use the correctly imported 'tooltipClasses' here
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: "#f5f5f9",
      color: "rgba(0, 0, 0, 87)",
      maxWidth: 400,
      fontSize: theme.typography.pxToRem(12),
      border: "1px solid #dadde9",
    },
  }));

  return (
    <>
      <div
        className="relative z-10 h-screen w-screen content-center bg-cover  ]"
        style={{ backgroundImage: 'url("/map-bg-1.png")' }}
      >
        <div className="  content-left place-self-center bg-blend-overlay ">
          <div className="hover:opacity-70">
            <svg
              width="100vw"
              // height="100vh"
              viewBox="0 0 1280 720"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_36_1959)">
                <Tooltip
                  title={
                    <React.Fragment>
                      <div class="text-left w-auto h-auto p-4">
                        <div class="w-18">
                          <img src={pytlogo} alt="PYT" />
                        </div>
                        {/* <div class="text-2xl font-bold">CCC</div> */}
                        {/* <div class="text-xl font-bold">PKS30</div> */}
                        <div class="text-lg ">PKS30</div>
                        <div class="text-lg ">Distance : 31.9Km.</div>
                        <div class="text-lg"> Elv gain : 1553+ m.</div>
                        <div class="text-lg">Cutoff time : 9Hrs</div>
                      </div>
                    </React.Fragment>
                  }
                  followCursor
                >
                  <path
                    d="M406.5 323.5L420.5 343H426L432 336.5L436.5 334L443 336.5L450.5 349C451.167 347 452.5 342.4 452.5 340V336.5L462.5 328.5H472.5L476.5 325.5L472.5 321.5C471.833 320.667 470.9 318.5 472.5 316.5C474.042 314.572 473.231 313.419 472.573 313.04L472.5 313C472.524 313.012 472.549 313.025 472.573 313.04L479 316.5L485 313L491.5 304H515.5C517.833 301.167 522.9 295.1 524.5 293.5L528 289.5L524.5 283H538H545L551 293.5L558 295.5L554 301L551 304V307.5H560.5L568 313L571 321.5L565 328.5L558 343L555.5 352L560.5 359V377L551 380L543 384L540 389V391.5V398L538 402.5L533.5 409.5H524.5L520.5 412L513.5 409.5L501.5 414L498 406L494.5 391.5L476.5 374.5L452.5 372.5L440 362H435L432 364.5L424.5 374.5H422.5L415.5 380L405 384L404 391.5L400 400.5L397 406L395.5 412L393 419L389.5 426L386.5 429.5L378 435L370.5 446L364 428L351 414L332.5 407L326 402.5L315 399.5L309.5 394.5L307 396L300.5 399.5L294.5 400.5L279 391.5L269.5 394.5H259.5V385.5L266.5 387.5L271.5 385.5L281.5 382L287 374.5C284.833 373.833 279.6 372 276 370C272.4 368 271.5 369.167 271.5 370L266.5 366.5L257.5 357V351.5L259.5 339L264 333L287 343H293L294.5 333L293 326L290 320L279 310V305.5L299 310L304 307.5L315 305.5L318.5 292L321.5 280.5L315 275L309.5 267L312 259L318.5 256V259L312 267L315 269L321.5 275L329.5 269L335 261L342.5 259L351 269L363 275L371 287.5L380.5 295.5L395.5 316.5L406.5 323.5Z"
                    fill="#05DBFF"
                  />
                </Tooltip>
              </g>
              <defs>
                <clipPath id="clip0_36_1959">
                  <rect width="1280" height="720" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </div>
          {/* <div class="text-left w-auto h-auto p-4 bg-white ">
            <div class="text-2xl font-bold">Pong Yaeng trail 2025</div>
            <div class="text-xl font-bold">PKS30</div>
            <div class="text-lg ">Distance : 31.9 กิโลเมตร</div>
            <div class="text-lg"> Elv gain : 1,553 เมตร</div>
            <div class="text-lg">Cutoff time : 9 ชั่วโมง</div>
          </div> */}
        </div>
      </div>
    </>
  );
}

export default Map;
