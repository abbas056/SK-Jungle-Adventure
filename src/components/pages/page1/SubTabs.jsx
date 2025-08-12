import React, { useEffect, useRef, useState } from "react";
import { images } from "../../../assets";
import Container from "../../../containers/container";
import { useCountDown } from "../../../utilities/useCountDown";
import { currentHour } from "../../../utilities/endpoints";

function getNextGoldenHourStart() {
  const now = new Date();
  let next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 16, 0, 0, 0));
  if (currentHour >= 17) {
    next.setUTCDate(next.getUTCDate() + 1);
  } else if (currentHour >= 16) {
    if (now.getUTCMinutes() >= 59 && now.getUTCSeconds() >= 59) {
      next.setUTCDate(next.getUTCDate() + 1);
    }
  }
  return next;
}

function isGoldenHour() {
  return currentHour === 16;
}

function SubTabs({ subTabs, setSubTabs }) {
  const [goldenHourActive, setGoldenHourActive] = useState(isGoldenHour());
  const [countdownTarget, setCountdownTarget] = useState(getNextGoldenHourStart());
  const [showCountdown, setShowCountdown] = useState(!isGoldenHour());
  const [days, hours, minutes, seconds] = useCountDown(countdownTarget);
  const prevGoldenHourActive = useRef(isGoldenHour());

  const leftTab = goldenHourActive ? "goldenHour" : "jungleHunt";
  const rightTab = goldenHourActive ? "jungleHunt" : "goldenHour";
  const tabImages = {
    jungleHunt: images.JungleHuntButton,
    goldenHour: goldenHourActive ? images.GoldenHourButton : images.GoldenHourButtonLocked,
  };

  //This useEffect sets the left tab as active on mount
  useEffect(() => {
    setSubTabs({ jungleHunt: false, goldenHour: false, [leftTab]: true });
  }, []); // Run once on mount

  useEffect(() => {
    const interval = setInterval(() => {
      const active = isGoldenHour();
      setGoldenHourActive(active);
      setShowCountdown(!active);
      setCountdownTarget(getNextGoldenHourStart());

      // Only auto-switch when Golden Hour status changes
      if (active !== prevGoldenHourActive.current) {
        if (active) {
          setSubTabs({ jungleHunt: false, goldenHour: true });
        } else {
          setSubTabs({ jungleHunt: true, goldenHour: false });
        }
        prevGoldenHourActive.current = active;
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [setSubTabs]);

  const handleTabSwitch = (id) => {
    if (id === "goldenHour" && !goldenHourActive) return;
    let newCat = { jungleHunt: false, goldenHour: false };
    setSubTabs({ ...newCat, [id]: true });
  };

  return (
    <Container
      className="flex justify-center items-center relative m-auto px-[3vw] py-[3vw]"
      image={images.ButtonsBase}
      width="55%"
      height="16vw"
      size="100% 100%"
    >
      <div className="flex flex-col items-center">
        <img
          onClick={() => handleTabSwitch(leftTab)}
          className={`w-[25vw] ${leftTab === "goldenHour" ? "h-[11vw]" : "h-[9vw]"} ${!subTabs[leftTab] ? "grayscale" : ""}`}
          src={tabImages[leftTab]}
          alt=""
          style={{ cursor: leftTab === "goldenHour" && !goldenHourActive ? "not-allowed" : "pointer" }}
        />
        {goldenHourActive && leftTab === "goldenHour" && (
          <span className="absolute bottom-[-2vw] left-[7vw] z-10 text-[2.5vw] leading-2.5 text-amber-50 f-tangoSansItalic">(16:00:00 GMT)</span>
        )}
      </div>
      <div className="flex flex-col items-center">
        <img
          onClick={() => handleTabSwitch(rightTab)}
          className={`w-[25vw] ${rightTab === "goldenHour" ? "h-[11vw]" : "h-[9vw]"} ${!subTabs[rightTab] ? "grayscale" : ""}`}
          src={tabImages[rightTab]}
          alt=""
          style={{ cursor: rightTab === "goldenHour" && !goldenHourActive ? "not-allowed" : "pointer" }}
        />
      </div>
      {showCountdown && (
        <span className="absolute bottom-[-4vw] right-[5vw] z-10 text-[2.5vw] leading-3 text-amber-50 f-tangoSansItalic">
          (16:00:00 GMT) <br />
          starts in {hours}:{minutes}:{seconds}
        </span>
      )}
    </Container>
  );
}

export default SubTabs;
