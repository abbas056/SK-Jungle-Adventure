import { images } from "../assets";
import Carousel from "../components/common/Carousel";
import Container from "../containers/container";
import { useRechargeWeaponTab1 } from "../hooks/queries/useTab1Query";
import { convertToPaginatedArray, getCountDays } from "./helper";
import { rewGet } from "./imageContext";

const Reward = ({ desc, count, textCss }) => {
  return (
    <span className="flex flex-col items-center gap-[1vw]">
      <div className="flex flex-col items-center justify-center">
        <img className="z-10 w-[12vw] h-[12vw] object-contain" src={rewGet(desc)} alt="" />
        <img className="mt-[-2vw] w-[16vw] object-contain" src={images.podium} alt="" />
      </div>
      <span className={`text-[2.8vw] w-[16vw] leading-none text-center ${textCss}`}>
        {desc} {getCountDays(desc, count)}
      </span>
    </span>
  );
};
const Rewards = ({ rewards }) => {
  return (
    <Carousel width="55vw" className="w-full mt-[5vw]" Infinite arrows>
      {rewards?.map((data, index) => (
        <div key={index} className="flex items-start justify-center gap-[1vw]">
          {data?.map((reward, index) => (
            <Reward key={index} desc={reward?.desc} count={reward?.count} />
          ))}
        </div>
      ))}
    </Carousel>
  );
};

const renderAnimalMsgWithIcons = (animalMsg) => {
  if (!animalMsg) return null;
  const iconMap = {
    leopard: images.leopardIcon,
    cheetah: images.cheetahIcon,
    lion: images.lionIcon,
    tiger: images.tigerIcon,
    wolf: images.wolfIcon,
  };
  const parts = animalMsg.split("+").map((part) => part.trim());

  return (
    <>
      {parts.map((part, idx) => {
        const animal = Object.keys(iconMap).find((animal) => part.toLowerCase().startsWith(animal));
        return (
          <span key={idx} className="text-[#ffe600]">
            <span>{part}</span>
            {animal && <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={iconMap[animal]} alt={animal} />}
            {idx < parts.length - 1 && <span className="mx-[0.5vw]">+</span>}
          </span>
        );
      })}
    </>
  );
};
export const popupsEndpoint = {
  tab2Popups: {
    singleShotSuccess: {
      title: images.beautfulBloom,
      description: ({ rewards }) => (
        <span className="px-[2vw] text-[5vw] leading-[6vw] text-white">
          You’ve successfully bloomed the petals{" "}
          <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.flowerIcon} alt="" /> and have won{" "}
          <Rewards rewards={convertToPaginatedArray(rewards, 3)} />
        </span>
      ),
    },
    insufficientPoints: {
      title: images.oopsTitle,
      description: (
        <div className="h-full flex flex-col items-center justify-center">
          <span className="px-[2vw] text-[5vw] leading-[6vw] text-white">
            You don’t have enough Talent Points{" "}
            <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.talentPointsIcon} alt="" /> to bloom petals right
            now. Receive more event gifts to earn Talent Points and try again!
          </span>
        </div>
      ),
    },
  },
  tab1Popups: {
    singleShotSuccess: {
      title: images.congratsTitle,
      description: ({ score, rewards }) => (
        <span className="px-[2vw] text-[4vw] leading-[6vw] text-white">
          You have successfully caught a <br /> {renderAnimalMsgWithIcons(score)} <br /> and have won{" "}
          <Rewards rewards={convertToPaginatedArray(rewards, 3)} />
        </span>
      ),
    },
    multiplePlay: {
      title: images.greatHunt,
      description: ({ score, rewards }) => (
        <span className="px-[2vw] text-[4vw] leading-[6vw] text-white">
          You have successfully caught a <br /> {renderAnimalMsgWithIcons(score)} <br /> and have won{" "}
          <Rewards rewards={convertToPaginatedArray(rewards, 3)} />
        </span>
      ),
    },
    insufficientPoints: {
      title: images.oopsTitle,
      description: (
        <div className="h-full flex flex-col items-center justify-center">
          <span className="px-[2vw] text-[5vw] leading-[6vw] text-white">
            You don’t have enough Hunt Points{" "}
            <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.gamePointIcon} alt="" /> to play right now. Send
            more event gifts & come back again.
          </span>
        </div>
      ),
    },
    rechargeSuccessful: {
      title: images.rechargeSuccessful,
      description: ({ rewards }) => (
        <span className="px-[2vw] text-[5vw] leading-[6vw] text-white">
          Your weapon <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.handGunIcon} alt="" /> has been recharged
          to <span className="text-[#ffe600]">1000 energy</span>{" "}
          <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.weponEnergyIcon} alt="" /> and you have won
          <Rewards rewards={convertToPaginatedArray(rewards, 3)} />
        </span>
      ),
    },
    insufficientHuntPoints: {
      title: images.oopsTitle,
      description: (
        <div className="h-full flex flex-col items-center justify-center">
          <span className="px-[2vw] text-[6vw] leading-[6vw] text-white">
            You don’t have enough <span className="text-[#ffe600]">Hunt Points</span>{" "}
            <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.gamePointIcon} alt="" /> to recharge your You don’t
            have enough <span className="text-[#ffe600]">Weapon</span>{" "}
            <img className="w-[5vw] h-[5vw] object-contain inline-block align-middle" src={images.handGunIcon} alt="" />. You don’t have enough{" "}
            <span className="text-[#ffe600]">Send more event gifts </span> & come back again.
          </span>
        </div>
      ),
    },
  },
};
