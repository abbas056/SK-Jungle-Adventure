import React from "react";
import { images } from "../../../assets";

function AnimalsTab({ animalsTab, setAnimalsTab }) {
  const tabSwitch = (id) => {
    let newCat = {
      lion: false,
      wolf: false,
      tiger: false,
      leopard: false,
      cheetah: false,
    };
    setAnimalsTab({ ...newCat, [id]: true });
  };
  return (
    <div className="flex flex-col items-center justify-center w-[90%]">
      <img className="w-full h-[2vw]" src={images.WoodenStick} alt="" />
      <div className="flex gap-2 mt-[-2vw]">
        <img className={`w-[14vw]  ${!animalsTab.lion ? "grayscale" : ""}`} onClick={() => tabSwitch("lion")} src={images.LionButton} alt="" />
        <img className={`w-[14vw]  ${!animalsTab.wolf ? "grayscale" : ""}`} onClick={() => tabSwitch("wolf")} src={images.WolfButton} alt="" />
        <img className={`w-[14vw]  ${!animalsTab.tiger ? "grayscale" : ""}`} onClick={() => tabSwitch("tiger")} src={images.TigerButton} alt="" />
        <img
          className={`w-[14vw]  ${!animalsTab.leopard ? "grayscale" : ""}`}
          onClick={() => tabSwitch("leopard")}
          src={images.LeopardButton}
          alt=""
        />
        <img
          className={`w-[14vw]  ${!animalsTab.cheetah ? "grayscale" : ""}`}
          onClick={() => tabSwitch("cheetah")}
          src={images.cheetahButton}
          alt=""
        />
      </div>
    </div>
  );
}

export default AnimalsTab;
