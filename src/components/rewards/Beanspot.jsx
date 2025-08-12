import React from "react";
import Container from "../../containers/container";
import { images } from "../../assets";

export default function Beanspot({ isBackground, beans }) {
  return (
    <div className="w-full h-full flex flex-col items-center text-white">
      <div className="w-[25vw] flex items-center justify-center text-[2.8vw] text-center bg-[#804726] rounded-4xl px-1 py-0.5 border-[1.5px] border-[#c0752d]">
        Beans Pot
      </div>
      <div className="flex flex-col items-center">
        <Container width="100%" height="100%" className="flex flex-col items-center justify-center">
          <img className="w-[30vw] h-[30vw] z-10 object-contain" src={images.beansPot} alt="" />
          <img className="w-[35vw] h-[15vw] mt-[-4vw] object-contain" src={images.PodiumBeanspot} alt="" />
        </Container>
        <Container image={images.beanCountBg} width="40vw" height="15vw" className="flex justify-center items-center p-6 ">
          <img className="inline-block align-middle w-[5vw] ml-[-3vw]" src={images.beanIcon} alt="" />
          <span className="inline-block align-middle text-[2.8vw] text-center">{beans || 0}</span>
        </Container>
      </div>
    </div>
  );
}
