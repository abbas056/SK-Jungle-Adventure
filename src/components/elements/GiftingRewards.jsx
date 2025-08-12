import React, { useState } from "react";
import RewardsBox from "../pages/page1/RewardsBox";
import { images } from "../../assets";
import ButtonsWithBG, { ButtonsWithoutBG } from "../SubButtons";
import { dailyTalentRewards, dailyUserRewards, overallTalentRewards, overallUserRewards } from "../../raw/users/rewards";
import RewardContainer from "../common/RewardContainer";
import { currentDate } from "../../utilities/endpoints";
import { useOverallQuery } from "../../hooks/queries/useOverallQuery";
import Container from "../../containers/container";

const ForGifterRewards = ({ activeTab, userTab }) => {
  const { eventInfo } = useOverallQuery();
  const beansPot = (eventInfo && eventInfo?.beansPotInfo && eventInfo?.beansPotInfo?.[`DAILY_USER_${currentDate}`]) || 0;

  switch (activeTab) {
    case images.dailyBtn:
      return <RewardsBox key={5} isBackground={false} rewards={dailyUserRewards} counter={beansPot} />;
    case images.overallBtn:
      return (
        <div className="mt-[-10vw]" key={6}>
          <RewardContainer rewards={overallUserRewards} userTab={userTab} />
        </div>
      );
    default:
      return null;
  }
};
const ForTalentRewards = ({ activeTab, userTab }) => {
  const { eventInfo } = useOverallQuery();
  const gemsPot = (eventInfo && eventInfo?.beansPotInfo && eventInfo?.beansPotInfo?.[`DAILY_GEMS_${currentDate}`]) || 0;
  switch (activeTab) {
    case images.dailyBtn:
      return (
        <div className="mt-[-15vw] text-white" key={3}>
          <RewardContainer rewards={dailyTalentRewards} userTab={userTab} />
          <div className="flex flex-col items-center">
            <span className="mt-[5vw] text-[5vw] text-center text-white">Gems Pot Counter</span>
            <div className="flex flex-col items-start justify-center relative">
              <img className="w-[40vw] object-contain" src={images.gemsBag} alt="" />
              <Container image={images.beanCountBg} width="40vw" height="15vw" className="flex-shrink-0 flex justify-end items-center pb-[1.5vw]">
                <div className="w-full h-[10vw] flex items-center justify-center gap-[1vw] text-center">
                  <img className="inline-block align-middle w-[5vw] ml-[-6vw]" src={images.gems} alt="" />
                  <span className="inline-block align-middle text-[3.2vw] text-center">{gemsPot || 0}</span>
                </div>
              </Container>
            </div>
          </div>
        </div>
      );
    case images.overallBtn:
      return (
        <div className="mt-[-17vw]" key={4}>
          <RewardContainer rewards={overallTalentRewards} userTab={userTab} />
        </div>
      );
    default:
      return null;
  }
};
const GifterTalentRewards = ({ userTab }) => {
  const [timeTab, setTimeTab] = useState(images.dailyBtn);
  switch (userTab) {
    case "Talent":
      return (
        <div className="px-[2vw]" key={7}>
          {/* daily and overall buttons */}
          <img className="w-full h-[1.8vw] mt-3" src={images.WoodenStick} alt="" />
          <ButtonsWithoutBG
            className="flex items-center justify-center gap-[1vw] mt-[-2vw] mb-[15vw] relative z-10"
            buttonOne={images.dailyBtn}
            buttonTwo={images.overallBtn}
            activeTab={timeTab}
            onClick={setTimeTab}
          />
          {/* rewards box */}
          <ForTalentRewards key={1} activeTab={timeTab} userTab={userTab} />
        </div>
      );
    case "Gifter":
      return (
        <div className="px-[2vw]" key={8}>
          <img className="w-full h-[1.8vw] mt-3" src={images.WoodenStick} alt="" />
          <ButtonsWithoutBG
            className="flex items-center justify-center gap-[1vw] mt-[-2vw] mb-[8vw] relative z-10"
            buttonOne={images.dailyBtn}
            buttonTwo={images.overallBtn}
            activeTab={timeTab}
            onClick={setTimeTab}
          />
          {/* rewards box */}
          <ForGifterRewards key={2} activeTab={timeTab} userTab={userTab} />
        </div>
      );
    default:
      return null;
  }
};

export default function GiftingRewards() {
  const [userTab, setUserTab] = useState("Talent");
  return (
    <div>
      <img className="w-[70vw] h-[15vw] object-contain mx-auto" src={images.giftingRewards} alt="" />
      <Container image={images.ButtonsBase} width="70%" height="13vw" size="100% 100%" className="flex items-center justify-center m-auto">
        <ButtonsWithoutBG
          className="flex items-center justify-center gap-[1vw] relative z-10"
          buttonOne={images.talentSelected}
          buttonTwo={images.giftersSelected}
          activeTab={userTab === "Talent" ? images.talentSelected : images.giftersSelected}
          onClick={() => setUserTab(userTab === "Talent" ? "Gifter" : "Talent")}
        />
      </Container>
      <GifterTalentRewards key={9} userTab={userTab} />
    </div>
  );
}
