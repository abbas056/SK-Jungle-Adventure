import React from "react";
import { images } from "../../assets";
import Tab1 from "../../pages/Tab1";
import Tab2 from "../../pages/Tab2";

function MainTabs({ tabs, setTabs, animalsTab, setAnimalsTab, tabIndex }) {
  const tabSwitch = (id) => {
    let newCat = {
      tab1: false,
      tab2: false,
    };
    setTabs({ ...newCat, [id]: true });
  };
  const renderingTabs = () => {
    switch (true) {
      case tabs.tab1:
        return <Tab1 tab={1} animalsTab={animalsTab} setAnimalsTab={setAnimalsTab} tabIndex={tabIndex} />;
      case tabs.tab2:
        return <Tab2 tab={2} />;
      default:
        return null;
    }
  };
  return (
    <>
      <div className="flex justify-center items-center gap-2 relative mt-[-25vw]">
        <img onClick={() => tabSwitch("tab1")} className={`w-[45vw] h-[30vw] ${!tabs.tab1 ? "grayscale" : ""}`} src={images.tab1} alt="" />
        <img onClick={() => tabSwitch("tab2")} className={`w-[45vw] h-[30vw] ${!tabs.tab2 ? "grayscale" : ""}`} src={images.tab2} alt="" />
      </div>
      <div>{renderingTabs()}</div>
    </>
  );
}

export default MainTabs;
