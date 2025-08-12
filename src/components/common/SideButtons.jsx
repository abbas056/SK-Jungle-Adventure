import React from "react";

import { images } from "../../assets";
import LanguageDrop from "./LanguageDrop";
import { usePopUpStore } from "../../store/popUpStore";
import PopUpWrapper from "../popups/PopUp";
import EventGifting from "../popups/EventGifting";

import Guide from "../popups/Guide";
import RewardContainer from "./RewardContainer";
import { event_gift } from "../../raw/users/rewards";

export default function SideButtons({}) {
  const { openPopUp, closePopUp } = usePopUpStore();
  return (
    <>
      <LanguageDrop />
      <img
        className="absolute w-[22vw] h-[22vw] object-contain z-[99] top-[140vw] right-0"
        src={images.eventGiftingBtn}
        onClick={() =>
          openPopUp(
            <PopUpWrapper
              backgroundImage={images.detailsBg}
              titleImage={images.eventGifting}
              onCloseClick={closePopUp}
              popUpHeight="170vw"
              popUpWidth="100%"
              popUpSize="100% 100%"
              popUpPos="center"
              popupTitleClass="w-full h-[16vw] object-contain z-[9] absolute top-[-3vw]"
              popupCloseClass="w-[7vw] h-[7vw] object-contain"
              className="h-[140vw] mt-[-5vw] "
            >
              <EventGifting />
            </PopUpWrapper>
          )
        }
        alt=""
      />
      <img
        className="absolute w-[22vw] h-[22vw] object-contain z-[99] top-[140vw] left-0"
        src={images.guideBtn}
        onClick={() =>
          openPopUp(
            <PopUpWrapper
              backgroundImage={images.detailsBg}
              titleImage={images.guideTitle}
              onCloseClick={closePopUp}
              popUpHeight="170vw"
              popUpWidth="100%"
              popUpSize="100% 100%"
              popUpPos="center"
              popupTitleClass="w-full h-[16vw] object-contain z-[9] absolute top-[-3vw]"
              popupCloseClass="w-[7vw] h-[7vw] object-contain"
              className="h-[140vw] mt-[-5vw] "
            >
              <RewardContainer rewards={event_gift} singleList />
              <Guide />
            </PopUpWrapper>
          )
        }
        alt=""
      />
    </>
  );
}
