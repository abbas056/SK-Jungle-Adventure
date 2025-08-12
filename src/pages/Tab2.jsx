import React from "react";
import PointGame from "../components/pages/PointGame";
import Container from "../containers/container";
import { images } from "../assets";
import WinnerBoard from "../components/leaderboard/WinnerBoard";
import TalentGame from "../components/pages/page2/TalentGame";
import { useWinnersDataTab2 } from "../hooks/queries/useTab2Query";
import useUserStore from "../store/userStore";
import { usePopUpStore } from "../store/popUpStore";
import { useOverallQuery } from "../hooks/queries/useOverallQuery";
import DetailPopUp from "../components/popups/Detail";
import { RecordPopupTabTwo } from "../components/popups/Record";
import PopUpWrapper from "../components/popups/PopUp";

export default function Tab2() {
  const { user } = useUserStore();
  const { eventInfo: userData } = useOverallQuery(user.uid);
  const { data: winnersData, isLoading } = useWinnersDataTab2();
  const { openPopUp, closePopUp } = usePopUpStore();

  return (
    <>
      <div className="flex justify-center gap-[1vw] relative">
        <PointGame
          background={images.talentPointsbg}
          pointIcon={images.talentPointsIcon}
          pointText={`My Talent Points: ${userData?.talentPoints || 0}`}
          pointTextClassName="text-white mt-5"
        />
      </div>
      <TalentGame gamePoints={userData?.talentPoints || 0} />
      <img
        className="absolute w-[22vw] h-[22vw] object-contain z-[99] top-[200vw] left-0"
        src={images.detailBtn}
        onClick={() =>
          openPopUp(
            <PopUpWrapper
              backgroundImage={images.detailsBg}
              titleImage={images.detailTitle}
              onCloseClick={closePopUp}
              popUpHeight="120vw"
              popUpWidth="100%"
              popUpSize="100% 100%"
              popUpPos="center"
              popupTitleClass="w-full h-[15vw] object-contain z-[9] absolute top-0"
              popupCloseClass="w-[10vw] h-[10vw] object-contain"
              className="h-[140vw] mt-[-5vw] pt-20 "
            >
              <DetailPopUp tab={2} />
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
              <RecordPopupTabTwo />
            </PopUpWrapper>
          )
        }
        alt=""
      />
      <Container
        image={images.leaderboard2Bg}
        size="100% 100%"
        width="100%"
        className="flex flex-col items-center justify-start px-[4vw] py-[6vw] gap-[1vw] mt-[8vw] pb-[20vw]"
      >
        <img className="w-[65%] mt-[-12vw]" src={images.boardTitle} alt="" />
        {isLoading ? (
          <span className="text-white text-[4vw] mt-[20vw] text-center block">Loading...</span>
        ) : winnersData?.count == 0 ? (
          <span className="text-white text-[4vw] mt-[20vw] text-center block">No Records Found</span>
        ) : (
          <WinnerBoard key={2} height="200vw" data={winnersData?.list} count={winnersData?.count} talent={true} />
        )}
      </Container>
    </>
  );
}
