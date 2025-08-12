import React, { useState } from "react";
import Container from "../../../containers/container";
import RewardsBox from "./RewardsBox";
import { images } from "./../../../assets/index";
import LeaderBoard from "../../leaderboard/LeaderBoad";
import { tabOneBeansRewards } from "../../../raw/users/rewards";
import useUserStore from "../../../store/userStore";
import { currentDate, previousDate } from "../../../utilities/endpoints";
import { useOverallQuery } from "../../../hooks/queries/useOverallQuery";
import AnimalsTab from "./AnimalsTab";
import PointGame from "../PointGame";
import UserTabButtons from "./UserTabButtons";
import { useLeaderboardPreviousDayTab1, useLeaderboardTodayTab1 } from "../../../hooks/queries/useTab1Query";

const LeaderBoardData = ({ userTab, todayData, prevDayData, estimatedBeans }) => {
  switch (userTab) {
    case "today":
      return <LeaderBoard score data={todayData} estimatedBeans={estimatedBeans} />;
    case "prevDay":
      return <LeaderBoard score previousDay data={prevDayData} estimatedBeans={estimatedBeans} />;
    default:
      return null;
  }
};

export default function Board({ tab, animalsTab, setAnimalsTab, tabIndex }) {
  const [userTab, setUserTab] = useState("today");
  const { user } = useUserStore();
  const { eventInfo: userData, eventInfo } = useOverallQuery(user.uid);
  const { data: todayData, isLoading: isLoadingTodayData } = useLeaderboardTodayTab1(tabIndex);
  const { data: prevDayData, isLoading: isLoadingPrevDayData } = useLeaderboardPreviousDayTab1(tabIndex);
  const beansPotToday = (userData && userData?.beansPotInfo && userData?.beansPotInfo?.[`DAILY_GAME_${currentDate}`]) || 0;
  const beansPotPrevDay = (userData && userData?.beansPotInfo && userData?.beansPotInfo?.[`DAILY_GAME_${previousDate}`]) || 0;
  const animalOrder = ["lion", "wolf", "tiger", "leopard", "cheetah"];
  const score = eventInfo?.dailyScores?.[String(animalOrder.findIndex((a) => animalsTab[a]) + 1)] || 0;
  const animalPercentages = {
    lion: 30,
    wolf: 25,
    tiger: 20,
    leopard: 15,
    cheetah: 10,
  };
  const selectedAnimal = Object.keys(animalsTab).find((animal) => animalsTab[animal]);
  const beansPotValue = userTab === "today" ? beansPotToday : beansPotPrevDay;
  const percentage = animalPercentages[selectedAnimal] || 0;
  const beans = Math.floor((percentage / 100) * (beansPotValue || 0));

  return (
    <Container
      image={images.leaderboardBg}
      size="100% 100%"
      width="100%"
      className="flex flex-col items-center justify-start px-[4vw] py-[2vw] gap-[1vw] mt-[8vw] pb-[25vw]"
    >
      <img className="w-[80%] mt-[-8vw]" src={images.boardTitle} alt="" />
      <AnimalsTab animalsTab={animalsTab} setAnimalsTab={setAnimalsTab} />
      <div className="w-[60%] bg-[#b85511] text-center text-[3vw] text-white rounded-4xl mt-2 mb-2 border-2">Daily Rewards for top 1 Winners</div>
      <RewardsBox rewards={tabOneBeansRewards} counter={beans ? beans : 0} tab={tab} />
      <PointGame
        background={images.MyDailyAnimalsCaughtBase}
        pointIcon={images.MyDailyAnimalsCaughtIcon}
        pointText={`My Daily Animals Caught: ${score}`}
        pointTextClassName="text-[white]"
      />
      <UserTabButtons onClick={setUserTab} userTab={userTab} />
      <img className="w-[65%] " src={images.winnerTitle} alt="" />
      {isLoadingTodayData || isLoadingPrevDayData ? (
        "Loading..."
      ) : (
        <LeaderBoardData userTab={userTab} todayData={todayData} prevDayData={prevDayData} estimatedBeans={beans} />
      )}
    </Container>
  );
}
