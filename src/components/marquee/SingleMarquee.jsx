import React from "react";
import { captureImageError, goTo } from "../../utilities/helper";
import Container from "../../containers/container";
import { images } from "../../assets";

export default function SingleMarquee({ ranking, name, image, userId, score, animalsTab, animalIcon, animalName }) {
  const frame = images.tickerFrame;
  let rewardsWon = (
    <>
      has caught {score} {animalName}
      {score > 1 ? "s" : ""} <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={animalIcon} alt="" /> & has ranked 1 in
      Jungle Hunt game.
    </>
  );

  return (
    <div className="flex items-center relative ml-[2vw]">
      <a className="flex-shrink-0 relative mr-[-9vw]" onClick={() => goTo(0, userId, userId)}>
        <Container width="12vw" height="12vw" size="100% 100%" postion="center" image={frame} key={ranking} className="relative z-[1]"></Container>
        <img
          className="absolute z-[1] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[9vw] h-[9vw] rounded-full"
          onErrorCapture={captureImageError}
          src={image ? image : images.unknown}
        />
      </a>
      <Container
        width="fit-content"
        height="10vw"
        size="100% 100%"
        image={"linear-gradient(to right, rgb(175 89 16 / 80%), rgb(175 89 16 / 80%), rgb(175 89 16 / 80%))"}
        key={ranking}
        className="border-[0.8vw] border-[#af5910ba] pl-[10vw] pr-[4vw] flex items-center justify-center rounded-full"
      >
        <span className="leading-none text-[2.8vw] text-center text-white text-shadow-[0_0_1vw_rgba(0,0,0)]">
          {name} {rewardsWon}
        </span>
      </Container>
    </div>
  );
}
