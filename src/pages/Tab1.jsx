import React, { useEffect, useState } from "react";
import PointGame from "../components/pages/PointGame";
import Board from "../components/pages/page1/Board";
import { images } from "../assets";
import PointCounter from "../components/pages/PointCounter";
import useUserStore from "../store/userStore";
import { useOverallQuery } from "../hooks/queries/useOverallQuery";
import { usePopUpStore } from "../store/popUpStore";
import PopUpWrapper from "../components/popups/PopUp";
import { RecordPopupTabOne } from "../components/popups/Record";
import DetailPopUp from "../components/popups/Detail";
import Container from "../containers/container";
import SubTabs from "../components/pages/page1/SubTabs";
import HuntGame from "../components/pages/page1/HuntGame";

export default function Tab1({ tab, animalsTab, setAnimalsTab, tabIndex }) {
  const { user } = useUserStore();
  const { openPopUp, closePopUp } = usePopUpStore();
  const { eventInfo } = useOverallQuery(user?.uid);
  const [subTabs, setSubTabs] = useState({
    jungleHunt: true,
    goldenHour: false,
  });
  const renderComponents = () => {
    if (subTabs.jungleHunt) {
      return <HuntGame key={1} gamePoints={eventInfo?.gamePoints || 0} subTabs={subTabs} />;
    } else {
      return <HuntGame key={2} gamePoints={eventInfo?.gamePoints || 0} subTabs={subTabs} />;
    }
  };
  return (
    <>
      <img
        className="absolute w-[22vw] h-[22vw] object-contain z-[99] top-[200vw] left-0"
        src={images.detailBtn}
        onClick={() =>
          openPopUp(
            <PopUpWrapper
              backgroundImage={images.detailsBg}
              titleImage={images.detailTitle}
              onCloseClick={closePopUp}
              popUpHeight="160vw"
              popUpWidth="100%"
              popUpSize="100% 100%"
              popUpPos="center"
              popupTitleClass="w-full h-[15vw] object-contain z-[9] absolute top-0"
              popupCloseClass="w-[10vw] h-[10vw] object-contain"
              className="h-[130vw] "
            >
              <span className="m-auto text-[6vw] text-center text-white flex justify-center">Catch Animals</span>
              <DetailPopUp tab={1} subTabs={subTabs} />
            </PopUpWrapper>
          )
        }
        alt=""
      />
      <img
        className="absolute w-[22vw] h-[22vw] object-contain z-[99] top-[200vw] right-0"
        src={images.recordBtn}
        onClick={() =>
          openPopUp(
            <PopUpWrapper
              backgroundImage={images.detailsBg}
              titleImage={images.recordTitle}
              onCloseClick={closePopUp}
              popUpHeight="150vw"
              popUpWidth="100%"
              popUpSize="100% 100%"
              popUpPos="center"
              popupTitleClass="w-[65%] h-[15vw] absolute top-[-2vw] z-[9]"
              popupCloseClass="w-[7vw] h-[7vw] object-contain"
              className="h-[110vw]"
            >
              <RecordPopupTabOne />
            </PopUpWrapper>
          )
        }
        alt=""
      />
      <SubTabs
        subTabs={subTabs}
        setSubTabs={setSubTabs}
        goldenHourStartTime={eventInfo?.goldenHourStartTime}
        goldenHourEndTime={eventInfo?.goldenHourEndTime}
      />
      <Container
        className="relative flex flex-col justify-start items-center pt-5"
        image={subTabs.jungleHunt ? images.gameBg1 : images.gameBg2}
        width="100%"
        height="190vw"
        size="100% 100%"
      >
        <PointGame
          background={images.gamePointBg}
          pointIcon={images.gamePointIcon}
          pointText={`My Hunt Points: ${eventInfo?.gamePoints || 0}`}
          pointTextClassName="text-[white]"
        />
        <img className="mx-auto w-[40vw]" src={images.Riffle} alt="" />
        <PointCounter energy={eventInfo?.energy || 0} />
        {renderComponents()}
      </Container>
      <Board tab={tab} animalsTab={animalsTab} setAnimalsTab={setAnimalsTab} tabIndex={tabIndex} />
    </>
  );
}
