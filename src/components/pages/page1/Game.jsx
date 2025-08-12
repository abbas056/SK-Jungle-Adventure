import React, { useEffect } from "react";
import Container from "../../../containers/container";
import { images } from "../../../assets";
import { useSvga } from "../../../hooks/svga/useSvga";

export default function VolleyBallGame({ animation, isdouble, areaTarget }) {
  const { player: mascotFrontPlayer } = useSvga({
    src: images.animations.mascotFront,
    id: "mascotFront",
  });
  const { player: mascotBackPlayer } = useSvga({
    src: images.animations.mascotBack,
    id: "mascotBack",
  });

  useEffect(() => {
    mascotFrontPlayer?.startAnimation();
    mascotBackPlayer?.startAnimation();
  }, [mascotFrontPlayer, mascotBackPlayer]);

  return (
    <div className="relative">
      {/* Mascot Front */}
      <div
        className={`absolute top-[-15vw] left-1/2 -translate-x-1/2 w-[70vw] h-[20vw]`}
        id="mascotBack"
      />

      <Container
        image={images.volleyballNetStand}
        width="95%"
        height="56vw"
        className="mt-[15vw] mb-[5vw] flex items-center flex-col justify-center gap-[3vw]"
      >
        {isdouble && (
          <span className="bg-[#80501ecb] text-[2.4vw] text-[#fff] p-[0.5vw_3vw] text-shadow-[0.3vw_0.3vw_0_#000] rounded-full border-[0.6vw] border-[#fff]">
            Double Reward Mode Activated
          </span>
        )}
        <div className="flex items-center mb-[25vw] justify-center gap-[15vw]">
          {!areaTarget || areaTarget == "Left" ? (
            <Container
              image={images.silverGamePointSelector}
              width="10vw"
              height="10vw"
              className="flex items-center  justify-center"
            >
              <span className="text-[2.5vw] leading-0 mt-[1vw] mr-[0.5vw] text-[#074eb8]">
                LEFT
              </span>
            </Container>
          ) : (
            <span className="w-[10vw]"></span>
          )}
          {!areaTarget || areaTarget == "Center" ? (
            <Container
              image={images.goldGamePointSelector}
              width="13vw"
              height="13vw"
              className="flex items-center  justify-center mb-[5vw]"
            >
              {" "}
              <span className="text-[2.5vw] leading-0 mt-[0.5vw] mr-[0.5vw] text-[#b83b07]">
                CENTER
              </span>
            </Container>
          ) : (
            <span className="w-[13vw]"></span>
          )}

          {!areaTarget || areaTarget == "Right" ? (
            <Container
              image={images.silverGamePointSelector}
              width="10vw"
              height="10vw"
              className="flex items-center  justify-center"
            >
              {" "}
              <span className="text-[2.5vw] leading-0 mt-[1vw] mr-[0.5vw] text-[#074eb8]">
                RIGHT
              </span>
            </Container>
          ) : (
            <span className="w-[10vw]"></span>
          )}
        </div>
      </Container>
      <div
        className={`absolute top-[30%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] ${
          animation.start && animation.type === "Center"
            ? "opacity-100"
            : "opacity-0"
        }`}
        id="callCenter"
      />
      <div
        className={`absolute top-[30%] left-[45%] -translate-x-1/2 -translate-y-1/2  w-[80vw] h-[80vw] ${
          animation.start && animation.type === "callCombo"
            ? "opacity-100"
            : "opacity-0"
        }`}
        id="callCombo"
      />
      <div
        className={`absolute top-[30%] left-[45%] -translate-x-1/2 -translate-y-1/2  w-[80vw] h-[80vw] ${
          animation.start && animation.type === "Left"
            ? "opacity-100"
            : "opacity-0"
        }`}
        id="callLeft"
      />
      <div
        className={`absolute top-[30%] left-[45%] -translate-x-1/2 -translate-y-1/2  w-[80vw] h-[80vw] ${
          animation.start && animation.type === "callMiss"
            ? "opacity-100"
            : "opacity-0"
        }`}
        id="callMiss"
      />
      <div
        className={`absolute top-[30%] left-[45%] -translate-x-1/2 -translate-y-1/2  w-[80vw] h-[80vw] ${
          animation.start && animation.type === "Right"
            ? "opacity-100"
            : "opacity-0"
        }`}
        id="callRight"
      />

      {/* Mascot Back */}
      <div
        className={`absolute bottom-[5vw] left-1/2 -translate-x-1/2 w-[70vw] h-[30vw] ${
          !animation.start ? "opacity-100" : "opacity-0"
        }`}
        id="mascotFront"
      />
    </div>
  );
}
