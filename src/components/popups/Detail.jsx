import React from "react";
import { TableBody, Table, TableHead, TableData, TableRow } from "../common/Table";
import { rewGet } from "../../utilities/imageContext";
import { getCountDays } from "../../utilities/helper";
import { tabOneGameRewards, tabOneGoldenHourRewards, tabOneRechargeWeapon, tabTwoGameRewards } from "../../raw/users/rewards";

export default function DetailPopUp({ tab, subTabs }) {
  const header = tab === 1 ? ["Button Name", "Hunt Points Required", "Animal Name", "Rewards"] : ["Button Name", "Talent Points Required", "Rewards"];

  const rewardsData =
    tab == 1 && subTabs.jungleHunt ? tabOneGameRewards : tab == 1 && subTabs.goldenHour ? tabOneGoldenHourRewards : tabTwoGameRewards;

  const header2 = ["Button Name", "Hunt Points Required", "Rewards"];

  return (
    <>
      <div className="w-[100%] mx-auto rounded-[2vw] border-[0.4vw] border-[#fff] overflow-hidden text-white">
        <Table className="w-full">
          <TableHead className="w-full">
            <TableRow className="w-full bg-[#7b7b43]">
              {header?.map((item, i) => (
                <TableData className={`text-center text-[2vw] p-[1vw] ${i !== header.length - 1 ? "border-r-[0.4vw] border-[#fff]" : ""}`} key={i}>
                  {item}
                </TableData>
              ))}
            </TableRow>
          </TableHead>
          <TableBody className="bg-[#764f39]">
            {rewardsData?.map((item, i) =>
              item.sections.map((section, sectionIndex) => (
                <TableRow className="border-b-[0.4vw] border-[#fff]" key={`${i}-${sectionIndex}`}>
                  {/* Button Name (Rowspan) */}
                  {sectionIndex === 0 && (
                    <TableData className="border-r-[0.4vw] p-[1vw] border-[#fff] text-[2vw] text-center" rowSpan={item.sections.length}>
                      {item.button}
                    </TableData>
                  )}

                  {/* Dynamic Column */}
                  {tab === 1 ? (
                    <>
                      {sectionIndex === 0 && (
                        <TableData className="border-r-[0.4vw] p-[1vw] border-[#fff] text-[2vw] text-center" rowSpan={item.sections.length}>
                          {item.level}
                        </TableData>
                      )}
                      <TableData className="border-r-[0.4vw] p-[1vw] border-[#fff] text-[2vw] text-center">{section.name}</TableData>
                    </>
                  ) : (
                    <TableData className="border-r-[0.4vw] p-[1vw] border-[#fff] text-[2vw] text-center">{section.type}</TableData>
                  )}

                  {/* Rewards */}
                  <TableData className="flex flex-wrap gap-[1vw] w-[23vw] p-[1vw]">
                    {section.rewards.map((reward, index) =>
                      reward.count == 0 ? (
                        <span key={index} className="w-full text-[2vw] leading-[5vw] text-center">
                          {reward.name}
                        </span>
                      ) : (
                        <span key={index} className="flex flex-col items-center gap-[1vw]">
                          <img className="w-[5vw] h-[5vw]" src={rewGet(reward.name)} alt="" />
                          <span className="text-[1.8vw] w-[10vw] text-center leading-none">
                            {reward.name} {getCountDays(reward.name, reward.count)}
                          </span>
                        </span>
                      )
                    )}
                  </TableData>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Recharge Weapon Table (Only if tab === 1) */}
      {tab === 1 && (
        <div className="flex flex-col justify-center">
          <span className="m-auto text-[6vw] text-center text-white mt-5">Recharge Weapon</span>

          <div className="w-[100%] mt-[4vw] mx-auto rounded-[2vw] border-[0.4vw] border-[#fff] overflow-hidden text-white">
            <Table className="w-full">
              <TableHead className="w-full">
                <TableRow className="w-full bg-[#7b7b43]">
                  {header2.map((item, i) => (
                    <TableData
                      className={`text-center text-[2vw] p-[1vw] ${i !== header2.length - 1 ? "border-r-[0.4vw] border-[#fff]" : ""}`}
                      key={i}
                    >
                      {item}
                    </TableData>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody className="bg-[#764f39]">
                {tabOneRechargeWeapon?.map((item, i) =>
                  item.sections.map((section, sectionIndex) => (
                    <TableRow className="border-b-[0.4vw] border-[#fff]" key={`${i}-${sectionIndex}`}>
                      {/* Button Name (Rowspan) */}
                      {sectionIndex === 0 && (
                        <TableData className="border-r-[0.4vw] p-[1vw] border-[#fff] text-[2vw] text-center" rowSpan={item.sections.length}>
                          {item.button}
                        </TableData>
                      )}

                      {/* Hunt Points Required */}
                      {sectionIndex === 0 && (
                        <TableData className="border-r-[0.4vw] p-[1vw] border-[#fff] text-[2vw] text-center" rowSpan={item.sections.length}>
                          {item.level}
                        </TableData>
                      )}

                      {/* Rewards */}
                      <TableData className="flex flex-wrap gap-[1vw] w-[23vw] p-[1vw]">
                        {section.rewards.map((reward, index) =>
                          reward.count == 0 ? (
                            <span key={index} className="w-full text-[2vw] leading-[5vw] text-center">
                              {reward.name}
                            </span>
                          ) : (
                            <span key={index} className="flex flex-col items-center gap-[1vw]">
                              <img className="w-[5vw] h-[5vw]" src={rewGet(reward.name)} alt="" />
                              <span className="text-[1.8vw] w-[10vw] text-center leading-none">
                                {reward.name} {getCountDays(reward.name, reward.count)}
                              </span>
                            </span>
                          )
                        )}
                      </TableData>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </>
  );
}
