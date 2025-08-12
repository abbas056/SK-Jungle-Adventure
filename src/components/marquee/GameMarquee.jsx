import React from "react";
import SingleMarquee from "./SingleMarquee";
import Marquee from "react-fast-marquee";

export default function GameMarquee({ data, animalIcon, animalName }) {
  const sliceData = data?.slice(0, 1);

  return (
    <div className="absolute w-[100vw] top-[80vw] h-fit">
      {sliceData?.length > 0 && (
        <Marquee gradient={false} speed={80}>
          {sliceData?.map((d, i) => (
            <SingleMarquee
              key={i}
              ranking={i + 1}
              image={d?.portrait && d?.portrait}
              score={d.userScore}
              userId={d.userId}
              name={d?.nickname}
              animalIcon={animalIcon}
              animalName={animalName}
            />
          ))}
        </Marquee>
      )}
    </div>
  );
}
