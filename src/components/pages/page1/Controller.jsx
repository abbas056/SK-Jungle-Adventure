import React from "react";
import { images } from "../../../assets";
import { inputFunction } from "../../../utilities/helper";

export default function Controller({ handleGameClick, combo, setCombo, max, isLoading, subTabs, animation }) {
  const handleInput = (event) => {
    setCombo(parseInt(inputFunction(max, event)));
  };
  return (
    <div className="relative h-[30vw] w-[85vw] flex items-center justify-between text-amber-50 mt-[5vw] ">
      <div className="w-[25vw] shrink-0 flex flex-col justify-center items-center gap-[1vw] mr-[-5vw]">
        <div className="flex items-center justify-center w-[16vw] h-[8vw] border-2 border-amber-50 rounded-[5vw] bg-[#c37138] text-[4vw] z-10">
          x{" "}
          <input
            className="ml-[1vw] w-[8vw] bg-transparent text-[#ffebb3] {} placeholder:text-[#ffebb389] outline-none text-shadow"
            type="number"
            placeholder="1"
            value={combo}
            onChange={handleInput}
          />
        </div>
        <div className="flex items-center justify-center text-[2.5vw]">Max value = 999</div>
      </div>
      {/* <img className={subTabs.jungleHunt ? "w-[40vw]" : "w-[37vw]"} src={subTabs.jungleHunt ? images.blackRiffle : images.goldenRiffle} alt="" /> */}

      <div
        className={`shrink-0 w-[60vw] h-[60vw] absolute left-[40%] -translate-1/2 ${combo === 1 ? "opacity-100" : "opacity-0"} ${
          subTabs.jungleHunt ? "top-[5vw]" : "top-[2.5vw]"
        }`}
        id="riffleSingleAnimation"
      />
      <div
        className={`shrink-0 w-[60vw] h-[60vw] absolute left-[40%] -translate-1/2 ${combo > 1 ? "opacity-100" : "opacity-0"}  ${
          subTabs.jungleHunt ? "top-[5vw]" : "top-[2.5vw]"
        }`}
        id="riffleComboAnimation"
      />

      <div className="w-[30vw] shrink-0 flex flex-col items-center z-10">
        <button disabled={isLoading}>
          <img
            className={`w-[25vw] h-[15vw] object-contain  ${isLoading ? "grayscale" : ""}`}
            onClick={handleGameClick}
            src={images.catchButton}
            alt=""
          />
        </button>
        <span className="flex items-center justify-center text-[2.5vw] leading-none p-[1vw_2vw]">30K Hunt Pts Req</span>
      </div>
    </div>
  );
}
