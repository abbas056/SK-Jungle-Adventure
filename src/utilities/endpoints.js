const cd = new Date();
// Get the previous day
const pd = new Date(cd);
pd.setDate(cd.getDate() - 1);
// Function to format a date in "YYYY-MM-DD" format
const formatDate = (date) => {
  const year = date.getUTCFullYear();
  const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = date.getUTCDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};
// Format the current and previous dates
const CurrentDate = formatDate(cd);
const PreviousDate = formatDate(pd);
// Get the current date in UTC
const currentUTCDate = new Date();
const currentUTCHour = currentUTCDate.getUTCHours();

// Get the previous hour in UTC
const previousUTCDate = new Date(currentUTCDate);
previousUTCDate.setUTCHours(currentUTCHour - 1);

// Function to format a number in two digits
const formatTwoDigits = (number) => {
  return number.toString().padStart(2, "0");
};

// Format the current and previous UTC hours
const CurrentUTCHour = parseInt(formatTwoDigits(currentUTCHour));
const PreviousUTCHour = parseInt(formatTwoDigits(previousUTCDate.getUTCHours()));

export const currentDate = CurrentDate;
export const previousDate = PreviousDate;
export const currentHour = CurrentUTCHour;
export const previousHour = PreviousUTCHour;

var eventDesc = "20250822_jungle_adventure";

const endpoints = {
  getUserEventInfo: "/api/activity/jungleAdventure/getUserEventInfo?userId=",
  tab1: {
    userGame: "/api/activity/jungleAdventure/playGame?playCount=",
    rechargeWeapon: "/api/activity/jungleAdventure/recharge",
    getWinner: `/api/activity/eidF/getWinnerRankInfo?eventDesc=${eventDesc}&rankIndex=1&pageNum=1&pageSize=20`,
    getRecord: (pageNumber, userId) =>
      `/api/activity/eidF/getRecordInfoV2?eventDesc=${eventDesc}&type=1&rankIndex=21&pageSize=20&pageNum=${pageNumber}&userId=${userId}`,
    getRechargeRecord: (pageNumber, userId) =>
      `/api/activity/eidF/getRecordInfoV2?eventDesc=${eventDesc}&type=3&rankIndex=21&pageSize=20&pageNum=${pageNumber}&userId=${userId}`,
    todayRank: (tabIndex) =>
      `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=15&pageNum=1&pageSize=20&dayIndex=${currentDate}_${tabIndex}`,
    previousDayRank: (tabIndex) =>
      `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=15&pageNum=1&pageSize=20&dayIndex=${previousDate}_${tabIndex}`,
  },
  tab2: {
    talentGame: (playCount) => `/api/activity/jungleAdventure/talentGarden?playCount=${playCount}`,
    getRecord: `/api/activity/eidF/getRecordInfoV2?eventDesc=${eventDesc}&type=2&rankIndex=21&pageNum=1&pageSize=20&userId=`,
    getWinner: `/api/activity/eidF/getWinnerRankInfo?eventDesc=${eventDesc}&rankIndex=1&pageNum=1&pageSize=20`,
  },
  event: {
    giftersOverall: `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=11&pageNum=1&pageSize=20`,
    talentsOverall: `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=12&pageNum=1&pageSize=20`,
    giftersToday: `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=13&pageNum=1&pageSize=20&dayIndex=${currentDate}`,
    giftersPreviousday: `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=13&pageNum=1&pageSize=20&dayIndex=${previousDate}`,
    talentsToday: `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=14&pageNum=1&pageSize=20&dayIndex=${currentDate}`,
    talentsPreviousday: `/api/activity/eidF/getLeaderboardInfoV2?eventDesc=${eventDesc}&rankIndex=14&pageNum=1&pageSize=20&dayIndex=${previousDate}`,
  },
};

export default endpoints;
