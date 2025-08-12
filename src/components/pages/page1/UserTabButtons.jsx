import React from "react";
import Container from "../../../containers/container";
import { images } from "../../../assets";

function UserTabButtons({ onClick, userTab }) {
  return (
    <div className={`mx-auto pl-[4vw] pr-[5vw] pb-[4vw] flex items-center justify-center gap-2 text-[#7c401a]`}>
      <span
        onClick={() => onClick("today")}
        className={`w-[22vw] h-[8vw] flex items-center justify-center text-[2.8vw]  ${userTab === "today" ? "grayscale-0" : "grayscale-100"}`}
        style={{ backgroundImage: `url(${images.TodayPrevSelected})`, backgroundSize: "100% 100%" }}
      >
        Today
      </span>
      <span
        onClick={() => onClick("prevDay")}
        className={`w-[22vw] h-[8vw] flex items-center justify-center text-[2.8vw] ${userTab === "prevDay" ? "grayscale-0" : "grayscale-100"}`}
        style={{ backgroundImage: `url(${images.TodayPrevSelected})`, backgroundSize: "100% 100%" }}
      >
        Previous Day
      </span>
    </div>
  );
}

export default UserTabButtons;
