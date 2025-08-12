import React from "react";
import Container from "../../containers/container";
import { images } from "../../assets";

export default function PointGame({ background, pointIcon, pointText, pointTextClassName }) {
  return (
    <Container image={background} width="60vw" height="18vw" className="flex items-center justify-center px-[7vw] py-[5vw] f-tangoSansItalic ">
      <img className="w-[7vw] h-[7vw] mt-[2vw]" src={pointIcon} alt="" />
      <span className={`w-[30vw] text-[3vw] leading-none text-center mt-[2vw] ${pointTextClassName}`}>{pointText}</span>
    </Container>
  );
}
