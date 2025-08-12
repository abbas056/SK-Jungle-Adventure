import React, { useState } from "react";
import { images } from "./assets";
import Container from "./containers/container";
import MainTabs from "./components/elements/MainTabs";
import SideButtons from "./components/common/SideButtons";
import { usePopUpStore, useToastStore } from "./store/popUpStore";
import GameMarquee from "./components/marquee/GameMarquee";
import { useLeaderboardTodayTab1 } from "./hooks/queries/useTab1Query";
import Toast from "./components/common/Toast";

function App() {
  const [tabs, setTabs] = useState({
    tab1: true,
    tab2: false,
  });
  const [animalsTab, setAnimalsTab] = useState({
    lion: true,
    wolf: false,
    tiger: false,
    leopard: false,
    cheetah: false,
  });
  const tabIndex = React.useMemo(() => {
    if (animalsTab.lion) {
      return 1;
    } else if (animalsTab.wolf) {
      return 2;
    } else if (animalsTab.tiger) {
      return 3;
    } else if (animalsTab.leopard) {
      return 4;
    } else if (animalsTab.cheetah) {
      return 5;
    }
    return 1;
  }, [animalsTab]);
  const { popUp } = usePopUpStore();
  const { toast } = useToastStore();
  const { data: todayData } = useLeaderboardTodayTab1(tabIndex);

  const selectedAnimal = Object.keys(animalsTab).find((key) => animalsTab[key]);
  let animalIcon;
  let animalName;

  switch (selectedAnimal) {
    case "lion":
      animalIcon = images.lionIcon;
      animalName = "Lion";
      break;
    case "wolf":
      animalIcon = images.wolfIcon;
      animalName = "Wolf";
      break;
    case "tiger":
      animalIcon = images.tigerIcon;
      animalName = "Tiger";
      break;
    case "leopard":
      animalIcon = images.leopardIcon;
      animalName = "Leopard";
      break;
    case "cheetah":
      animalIcon = images.cheetahIcon;
      animalName = "Cheetah";
      break;
    default:
      console.warn("No animal selected");
  }
  return (
    <>
      <span id="extraContent"></span>
      <Container className="w-full min-h-screen overflow-x-hidden" image={images.background1} size="100% 100%" width="100vw">
        {popUp.message && popUp.message}
        {toast.message && <Toast message={toast.message} />}
        <SideButtons />
        <Container className="relative" image={images.header} width="100%" height="130vw" size="100% 100%">
          {tabs.tab1 && <GameMarquee data={todayData?.list} animalIcon={animalIcon} animalName={animalName} />}
        </Container>
        <MainTabs tabs={tabs} setTabs={setTabs} animalsTab={animalsTab} setAnimalsTab={setAnimalsTab} tabIndex={tabIndex} />
        <span className="py-[2vw] text-white text-[4vw] text-center block">All Rights Reserved</span>
      </Container>
    </>
  );
}

export default App;
