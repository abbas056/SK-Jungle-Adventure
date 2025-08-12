import React, { useState } from "react";
import Container from "../../containers/container";
import { images } from "../../assets";
import { rewGet } from "../../utilities/imageContext";
import Carousel from "./Carousel";
import { getCountDays } from "../../utilities/helper";

const RewardItem = ({ _data, singleList, combined }) => {
  return (
    <div className="flex flex-col items-center mt-[5vw] justify-center gap-[0.5vw]">
      <Container image={images.rewardsBaseBg} width="13vw" height="13vw" className="flex items-start justify-center">
        <img className="w-[8vw] h-[8vw] object-contain mt-[-4vw]" src={rewGet(_data?.desc)} alt="" />
      </Container>
      {_data?.price && (
        <div className="flex items-center justify-center text-[1.4vw] font-bold bg-amber-800 border-[#fff] border-[0.2vw] mt-[-7vw] z-10 rounded-[3vw] px-[1vw] py-[0.3vw]  text-center text-white">
          <img className="w-[2vw] h-[2vw] object-contain inline-block align-middle" src={images.beanIcon} alt="" />{" "}
          <span className="flex items-center justify-center"> {_data?.price}</span>
        </div>
      )}
      {!combined && (
        <span className={`text-[1.8vw] ${singleList ? "w-[10vw] h-[3vw] mt-[1vw]" : "w-[13vw] mt-[-4vw]"} text-center leading-none text-white`}>
          {_data?.desc} {_data?.count && `${getCountDays(_data?.desc, _data?.count)}`}
        </span>
      )}
    </div>
  );
};

const RewardSingleList = ({ combined, _data, singleList }) => {
  return _data?.map((data, _index) => {
    return (
      <>
        {singleList && (
          <span className="absolute text-center bg-[#774022] p-0.5 w-[25vw] text-[3.5vw] text-white rounded-[5vw] top-9">Event Gifts</span>
        )}
        <RewardItem _data={data} combined={combined} key={_index} singleList={singleList} />
      </>
    );
  });
};

const RewardCarouselList = ({ _data, userTab }) => {
  const [indexx, setIndexx] = useState(0);
  const __data = _data?.find((d, i) => i == indexx);
  return (
    <div className="flex flex-col w-[100%] items-center">
      <Carousel setIndex={setIndexx} indicator className="w-[100%]" width="46vw" Infinite arrows>
        {_data?.map((data, _index) => {
          return (
            <div className={`flex flex-col items-center justify-center gap-[4vw]`}>
              <span className="text-center bg-[#774022] px-3 py-1  text-[3vw] text-white rounded-[5vw] top-10">
                {data.rank && `Top ${data.rank} ${data.target ? `Target: ${data.target}` : ""}`}
              </span>
              <div className={`min-w-[100%] flex items-start justify-center gap-[2vw] `}>
                <RewardSingleList _data={data.rewards} combined={data?.combined} />
              </div>
            </div>
          );
        })}
      </Carousel>

      {__data?.combined && (
        <Container
          image={images.textBase}
          size="100% 100%"
          height="14vw"
          className="flex justify-center items-center absolute w-[45vw] bottom-0  text-center leading-none text-[2.2vw] text-white mb-[-10vw]"
        >
          <span className="w-[70%]">
            {__data?.rewards?.map((dd, ii) =>
              ii !== 0
                ? " + " + (dd?.percent ? dd.percent : dd.desc + " " + getCountDays(dd.desc, dd.count))
                : dd?.percent
                ? dd.percent
                : dd.desc + " " + getCountDays(dd.desc, dd.count)
            )}
          </span>
        </Container>
      )}
    </div>
  );
};

export default function RewardContainer({ rewards, singleList, userTab }) {
  return (
    <Container
      image={images.rewardsBg}
      width="100%"
      size="100% 100%"
      height="50vw"
      className="flex items-center justify-center gap-2 pl-[5vw] pr-[5vw] f-tangoSansItalic"
    >
      {singleList ? <RewardSingleList _data={rewards} singleList={singleList} /> : <RewardCarouselList _data={rewards} userTab={userTab} />}
    </Container>
  );
}
