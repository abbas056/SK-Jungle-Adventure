import { images } from "../assets";
import { baseURL } from "../URL";
function convertToMultiplierText(input) {
  const match = input.match(/(\d+(?:\.\d+)?)%/); // handles 40% or 40.5%
  if (!match) return null;
  const multiplier = parseFloat(match[1]);
  return `${multiplier}% of Pot`;
}
export const getCountDays = (input, count) => {
  if (input?.includes("beanbag") || input?.includes("Bean Bag")) {
    return `worth ${count} Beans`;
  } else if (input?.includes("beanspot") || input?.includes("beans pot")) {
    return convertToMultiplierText(count);
  } else if (
    input?.includes("Beans") ||
    input?.includes("bean") ||
    input?.includes("gems") ||
    input?.includes("Gems")
  ) {
    return `x${count}`;
  } else {
    return `x${count <= 1 ? count + " day" : count + " days"}`;
  }
};
export const captureImageError = (event) => {
  event.target.src = images.unknown;
  return true;
};
export const wheelGame = (min, max) => {
  let randomNumber = Math.floor(Math.random() * (max - min) + min);
  return {
    errorCode: 0,
    msg: "success",
    data: {
      firstLevel: randomNumber,
      rewardList: [
        {
          type: 1,
          count: 6000,
          desc: "Beans",
        },
        {
          type: 4,
          id: 1663,
          count: 12,
          desc: "Bumblebee Entrance",
        },
        {
          type: 4,
          id: 1664,
          count: 20,
          desc: "Phantom Entrance",
        },
        {
          type: 5,
          id: 112,
          count: 11,
          desc: "Ramadan Mubarak Room Skin",
        },
        {
          type: 5,
          id: 85,
          count: 13,
          desc: "FireBrand Room Skin",
        },
        {
          type: 5,
          id: 83,
          count: 7,
          desc: "Desert Knight Room Skin(New)",
        },
        {
          type: 6,
          id: 139,
          count: 7,
          desc: "Ignite Frame",
        },
        {
          type: 6,
          id: 31,
          count: 10,
          desc: "Ramadan Glory Frame",
        },
      ],
      itemInfo: [
        {
          index: 1,
          count: 25,
        },
        {
          index: 2,
          count: 28,
        },
        {
          index: 3,
          count: 39,
        },
        {
          index: 4,
          count: 7,
        },
      ],
    },
  };
};
export const drawGame = (min, max) => {
  let randomNumber = Math.floor(Math.random() * (max - min) + min);
  return {
    errorCode: 0,
    msg: "success",
    data: {
      scores: randomNumber,
      rewardContent:
        "VIP x 1 day + 500 Beans + Victory Slide entrance x 2 days",
      rewardDTOList: [
        {
          type: 8,
          id: 100001,
          count: 1,
          desc: "VIP",
        },
        {
          type: 1,
          count: 500,
          desc: "Beans",
        },
        {
          type: 4,
          id: 1548,
          count: 2,
          desc: "Victory Slide entrance",
        },
      ],
    },
  };
};
export const bodyFixes = (check, scroll, set) => {
  if (check) {
    document.body.style.overflowY = "auto";
    document.body.style.removeProperty("top");
    document.body.style.removeProperty("position");
    window.scrollTo(0, scroll);
  } else {
    document.body.style.position = "fixed";
    // document.body.style.top = `${scroll}vw`;
    document.body.style.overflowY = "hidden";
    set(window.pageYOffset);
  }
};
export function convertToPaginatedArray(flatArray, itemsPerPage) {
  if (flatArray?.length > itemsPerPage) {
    const paginatedArray = [];
    for (let i = 0; i < flatArray.length; i += itemsPerPage) {
      const page = flatArray.slice(i, i + itemsPerPage);
      paginatedArray.push(page);
    }
    return paginatedArray;
  }
  return [flatArray];
}
export function createMarkup(markUp) {
  return { __html: markUp };
}

export const getLevelUrl = (talent, level) => {
  let newlevel = level > 1 ? level : 1;
  if (talent) {
    return baseURL + "/streamkar/common/img/tlv/" + newlevel + ".png";
  } else {
    return baseURL + "/streamkar/common/img/ulv/" + newlevel + ".png";
  }
};

export const blockInvalidChar = (e) => {
  if (["e", "E", "+", "-", "."].includes(e.key)) {
    e.preventDefault();
  }
};

// export const checkShowData = (data, clas) => {
//   const nestdata = convertToNestedArray(data);
//   if (data.length > 1) {
//     return (
//       <RewardSlider2 indicator noarrow smallSlider Infinite>
//         {data.map((x, i) => {
//           return (
//             <span className={clas}>
//               <span key={i} className={`${clas}-data`}>
//                 <img src={rewGet(x?.desc)} />
//                 <span className="color-primary">
//                   {x?.desc} {getCountDays(x?.desc, x?.count)}
//                 </span>
//               </span>
//             </span>
//           );
//         })}
//       </RewardSlider2>
//     );
//   } else {
//     return (
//       <span className={clas}>
//         {data?.map((d, i) => {
//           return (
//             <span key={i} className={`${clas}-data`}>
//               <img src={rewGet(d.desc)} />
//               <span className="color-primary">
//                 {d.desc} {getCountDays(d.desc, d.count)}
//               </span>
//             </span>
//           );
//         })}
//       </span>
//     );
//   }
// };

export const inputFunction = (max, event) => {
  let val = event.target.value.replace(/[^0-9]/g, "");
  let number = val.includes("0") ? (val.length > 3 ? "" : val) : val;
  number =
    parseInt(number) > max ? max : parseInt(number) < 0 ? 1 : parseInt(number);
  return parseInt(isNaN(number) ? "" : number);
};

export function convertToNestedArray(arr) {
  let nestedArray = [];
  for (let i = 0; i < arr.length; i += 3) {
    nestedArray.push(arr.slice(i, i + 3));
  }
  return nestedArray;
}
export const convertToTime = (time) => {
  let dateObject = new Date(time);

  return dateObject.toLocaleString("en-US", { timeZone: "GMT" });
};
export const timeinHM = (time) => {
  let dateObject = new Date(time);
  const hour =
    dateObject.getUTCHours() < 10
      ? "0" + dateObject.getUTCHours()
      : dateObject.getUTCHours();
  const minute =
    dateObject.getUTCMinutes() < 10
      ? "0" + dateObject.getUTCMinutes()
      : dateObject.getUTCMinutes();
  return hour + ":" + minute;
};
export function getOrdinal(n) {
  let ord = "th";

  if (n % 10 == 1 && n % 100 != 11) {
    ord = "st";
  } else if (n % 10 == 2 && n % 100 != 12) {
    ord = "nd";
  } else if (n % 10 == 3 && n % 100 != 13) {
    ord = "rd";
  }

  return ord;
}
export function circularText(
  className,
  text,
  radius,
  range,
  startPos,
  css,
  bottomCss
) {
  var textArr = text.split("");
  var deg = range / textArr.length;
  var newElement = "";
  textArr.forEach(function (ch) {
    ch =
      '<p style="height:' +
      radius +
      "vw;" +
      css +
      "; transform:rotate(" +
      startPos +
      "deg); left:50%;top:" +
      (radius / 2 - radius) +
      'vw; position:absolute; transform-origin:0 100%">' +
      '<span style="' +
      bottomCss +
      '">' +
      ch +
      "</span>" +
      "</p>";
    newElement = newElement + ch;
    startPos += deg;
  });
  return `<div class="${className}">${newElement}</div>`;
}
export function goTo(isLive, userId, roomId) {
  if (window.UA.android) {
    let url = "streamkar://m.streamkar.com/route";
    if (isLive) {
      url = url + "/room?roomId=" + roomId;
    } else {
      url = url + "/user?userId=" + userId;
    }
    if (userId || roomId) {
      window.phone.routeViewPage(url);
    }
  } else {
    window.location.href = "http://www.kktv1.com/m/?roomid=" + userId + "";
  }
}
