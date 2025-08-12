import React from "react";
import { images } from "../../assets";
import { getOrdinal } from "../../utilities/helper";
import Carousel from "../common/Carousel";
import Container from "../../containers/container";
import { rewGet } from "../../utilities/imageContext";

const SliderItemIndex = ({ index }) => {
  return (
    <span className="w-[20vw] flex items-center justify-center text-[3vw] text-center bg-[#804726] rounded-4xl px-3 py-1 text-white">
      Top {index} <sup>{getOrdinal(index)}</sup>
    </span>
  );
};
const SliderItemIndexWithBackground = ({ index }) => {
  return (
    <div className="w-[25vw] flex items-center justify-center text-[2.6vw] text-center bg-[#545454] rounded-4xl px-1 py-0.5 text-white border-[1.5px] border-[#8c8787]">
      {index}
    </div>
  );
};

const SliderItem = ({ item, index }) => {
  return (
    <div className="flex flex-col items-center text-white">
      <Container width="100%" height="100%" className="flex flex-col items-center justify-center">
        <img className="w-[30vw] h-[30vw] z-10 object-contain" src={rewGet(item.desc)} alt="" key={index} />
        <img className="w-[35vw] h-[15vw] mt-[-4vw] object-contain" src={images.PodiumReward} alt="" />
      </Container>
      <Container image={images.rewardsName} width="35vw" height="15vw" className="flex justify-center items-center p-4 ">
        <div className="w-[20vw] mt-[-2vw] flex items-center justify-center text-center text-[3vw] leading-none">{item.percent}</div>
      </Container>
    </div>
  );
};
const SliderItems = ({ isBackground, rewards, tab }) =>
  rewards?.length > 0 && (
    <Carousel className="w-full" width="36vw" Infinite arrows={!tab} indicator={!tab}>
      {rewards?.map((item, i) => {
        let index = item.rank;
        return (
          <div className="w-full flex flex-col items-center" key={i}>
            {isBackground ? <SliderItemIndexWithBackground index={index} /> : <SliderItemIndex index={item.rank} />}
            <SliderItem item={item} index={index} />
          </div>
        );
      })}
    </Carousel>
  );

export default SliderItems;
