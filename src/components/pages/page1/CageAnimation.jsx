import React, { useEffect, useRef } from "react";
import { useSvga } from "../../../hooks/svga/useSvga";
import { images } from "../../../assets";

const CageAnimation = ({ show, position = "", onEnd }) => {
  const { player } = useSvga({
    src: images.animations.netAnimation,
    id: "cageAniamtion",
  });

  useEffect(() => {
    if (show && player?.startAnimation) {
      player.startAnimation();
      const timeout = setTimeout(() => {
        player.pauseAnimation?.();
        onEnd?.();
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [show, player, onEnd]);

  return <div id="cageAniamtion" className={`absolute w-[75vw] h-[75vw] z-[50] ${position}`} />;
};

export default CageAnimation;
