import React from "react";
import SliderItems from "../../rewards/SliderItems";

import Beanspot from "../../rewards/Beanspot";

function RewardsBox({ isBackground = true, rewards, counter, tab }) {
  return (
    <div className="w-[100%%] mx-auto relative grid grid-cols-2 items-center">
      <Beanspot isBackground={isBackground} beans={counter} />
      <SliderItems isBackground={isBackground} rewards={rewards} tab={tab} />
    </div>
  );
}

export default RewardsBox;
