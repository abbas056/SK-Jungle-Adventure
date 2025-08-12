import React from "react";
import Container from "../containers/container";

export function ButtonsWithoutBG({ activeTab, buttonOne, buttonTwo, buttonWidth = "22vw", buttonHeight = "12vw", className, onClick, ...props }) {
  return (
    <div className={className} {...props}>
      <img
        className={`object-contain ${activeTab === buttonOne ? "" : "grayscale"}`}
        style={{
          width: buttonWidth,
          height: buttonHeight,
        }}
        src={buttonOne}
        alt=""
        onClick={() => onClick(buttonOne)}
      />
      <img
        className={`object-contain ${activeTab === buttonTwo ? "" : "grayscale"}`}
        style={{
          width: buttonWidth,
          height: buttonHeight,
        }}
        src={buttonTwo}
        alt=""
        onClick={() => onClick(buttonTwo)}
      />
    </div>
  );
}

function ButtonsWithBG({ backgroundImageSelection, ImageSelection, className, width = "45vw", height = "9vw", ...props }) {
  return (
    <Container image={backgroundImageSelection} width={width} height={height} postion="center" size="100% 100%" className={className} {...props}>
      <img className="w-[21vw] h-[10vw] object-contain" src={ImageSelection} alt="" />
    </Container>
  );
}

export default ButtonsWithBG;
