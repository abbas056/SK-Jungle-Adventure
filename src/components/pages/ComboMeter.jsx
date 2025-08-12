import React from "react";
import { images } from "../../assets";
import Container from "../../containers/container";

export default function ComboMeter({ counter }) {
  return (
    <Container
      image={images.comboMeter}
      width="32vw"
      height="16vw"
      className="items-center mt-[3vw] p-[1vw] gap-[1vw]"
    >
      <span className="block text-[2.5vw] leading-none text-center text-[#aa5307] font-bold">
        Combo Meter
      </span>
      <div className="flex justify-center gap-[1vw] mt-[1vw]">
        <img
          className="inline w-[4vw] h-[4vw] mt-[-1vw] align-middle"
          src={images.dailyPointIcon}
          alt=""
        />
        <span className="inline text-[2.5vw] leading-none text-center text-[#aa5307]">
          {counter || 0}/5
        </span>
      </div>
    </Container>
  );
}
