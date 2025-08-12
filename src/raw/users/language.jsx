export const langData = [
  {
    key: "English",
    guide: [
      {
        section: "Intro",
        content: (
          <ul>
            <li>When you send event gifts, you will get Hunt Points</li>
            <li>1 bean of event gift sent = 1 Hunt Points</li>
            <li>With these points, you will be able to play this event.</li>
          </ul>
        ),
      },
      {
        section: "Jungle Hunt",
        content: (
          <>
            <ul className="list-disc text-[2.5vw] pl-[2.5vw] text-white">
              <li>This is the first part of the event.</li>
              <li>There will be 2 tabs. i-e Jungle Hunt and Golden Hour.</li>
              <li>In the Jungle hunt part, you have to catch different animals in the forest.</li>
              <li>In the forest, there are 5 types of wild animals (Lion, wolf, Tiger, leopard, cheetah).</li>
              <li>A “Weapon” is displayed at the top of the forest.</li>
              <li>There is a “Progress Bar” on the weapon that shows its energy level (1000 Energy).</li>
              <li>Each time you catch an animal, the progress bar decreases by 1 energy.</li>
              <li>In order to catch the animals, you have to recharge the energy of the weapon.</li>
              <li>
                A ‘Recharge’ button appears in the popup message. Simply tap the ‘Recharge’ button to recharge your weapon directly from the popup.
              </li>
              <li>1-time successful tap on “Recharge” button =100K Hunt points.</li>
              <li>When you tap on the Recharge button,100k Hunt points will be deducted, the weapon will be recharged and user will get a reward.</li>
              <li>A “CATCH” button is displayed on the webpage along with text input box with default value “x1”and a maximum value “x999”.</li>
              <li>1-time successful tap on “Catch” button =30K Hunt points.</li>
              <li>
                When you tap on the “Catch” button, a random animal will be caught and 30K Hunt points will be deducted, 1 weapon energy decreases and
                user will get a reward based on the animal caught.
              </li>
              <li>When you catch the animal, you will get a reward.</li>
              <li>In the Golden Hour part, each day there will be a special hour for you.</li>
              <li>Golden Hour will starts from 16:00:00 GMT to 16:59:59 GMT.</li>
              <li>Before Golden Hour begins, a countdown timer will appear which shows how much time is left until the golden hour starts.</li>
              <li>During this hour, all animals you catch will get double rewards.</li>
              <li>
                When you tap on the Catch button, a random animal will be caught, the normal reward will be doubled (x2), but the weapon energy
                reduction will remain the same.
              </li>
              <li>Each Animal display its own independent leaderboard.</li>
              <li>The top 1 user in each of 5 animals with the highest daily animals caught will be rewarded with Beans Pot rewards daily.</li>
              <li>5 animals buttons are displayed in the leaderboard, i.e. Lion, Wolf, Tiger, Leopard & Cheetah.</li>
              <li>When you tap on these buttons, the leaderboard will be displayed according to the selected Animal type.</li>
              <li>“My Daily Animals caught” Counter is displayed on the webpage.</li>
              <li>Each time you catch an animal successfully, the value “1”will be added to the “My Daily animals caught” counter accordingly.</li>
              <li>“My Daily Animals Caught” counter will reset daily at 00:00:00 GMT.</li>
              <li>Top 1st user of each animal will win Beans Pot Reward daily.</li>
              <li>
                1% of total spending will be collected and distributed across individual Animal Beanspots. Each Beanspot will receive a different
                percentage share of the total 1%. The Beans collected in each Beanspot will be awarded daily to the top 1st ranker on that Animal’s
                leaderboard (i.e., the highest-ranking user for each Animal).
              </li>
            </ul>
            <div className="overflow-x-auto mt-[2vw]">
              <table className="table-auto w-full text-[2.5vw] text-white border border-white">
                <thead className="bg-[#6a7b45] text-white">
                  <tr>
                    <th className="border border-white px-[2vw] py-[1vw]">Animal Name</th>
                    <th className="border border-white px-[2vw] py-[1vw]">% of total spending in beanspot</th>
                    <th className="border border-white px-[2vw] py-[1vw]">Rank</th>
                    <th className="border border-white px-[2vw] py-[1vw]">Reward</th>
                    <th className="border border-white px-[2vw] py-[1vw]">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Lion", percent: "0.3%", cost: "1%" },
                    { name: "Wolf", percent: "0.25%", cost: "" },
                    { name: "Tiger", percent: "0.2%", cost: "" },
                    { name: "Leopard", percent: "0.15%", cost: "" },
                    { name: "Cheetah", percent: "0.1%", cost: "" },
                  ].map((animal, idx) => (
                    <tr key={idx} className="text-center">
                      <td className="border border-white px-[2vw] py-[1vw]">{animal.name}</td>
                      <td className="border border-white px-[2vw] py-[1vw]">{animal.percent}</td>
                      <td className="border border-white px-[2vw] py-[1vw]">Top 1</td>
                      <td className="border border-white px-[2vw] py-[1vw]">100% of the beans pot</td>
                      <td className="border border-white px-[2vw] py-[1vw]">{animal.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ),
      },
      {
        section: "Talent Garden",
        content: (
          <ul className="list-disc text-[2.5vw] pl-[2.5vw] text-white">
            <li>This part of the event is for the Talents only.</li>
            <li>“My Talent Points” counter is displayed on the webpage.</li>
            <li>1 bean of event gift Received = 1 Talent Point.</li>
            <li>A “Blossom Clearing” is displayed on the webpage.</li>
            <li>Below the “Blossom Clearing”, 3 combo selection buttons (x1, x10, x100) are displayed.</li>
            <li>Below these selection buttons, a “Bloom Petals” button is displayed.</li>
            <li>1-time successful tap on “Bloom Petals” button = 30K Talent points.</li>
            <li>You will have to select a combo first, then tap on the “Bloom Petals” button.</li>
            <li>
              When you select combo x1 and tap on the “Bloom Petals” button successfully, talent points will be deducted (30K Talent Points) & you
              will get a reward.
            </li>
          </ul>
        ),
      },
      {
        section: "Event Gifting (Overall)",
        content: [
          {
            for: "users",
            details: (
              <ul className="list-disc pl-[2.5vw] text-[2.5vw] text-white">
                <li>1.In the total ranking, the top 3 users will be rewarded.</li>
                <li>2.Rewards will be sent after 7 working days of the event end date.</li>
              </ul>
            ),
          },
          {
            for: "talents",
            details: (
              <ul className="list-disc pl-[2.5vw] text-[2.5vw] text-white">
                <li>1.In the total ranking, the top 3 talents will be rewarded.</li>
                <li>2.Rewards will be sent after 7 working days of the event end date.</li>
              </ul>
            ),
          },
        ],
      },
    ],
  },
  {
    key: "Urdu/Hindi",
    guide: [
      {
        section: "Intro",
        content: (
          <ul>
            <li>Jab aap event gifts bhejen gy, toh aap haasil karen gy Hunt Points.</li>
            <li>1 bean of event gift sent = 1 Hunt Points.</li>
            <li>In points k sath, aap yeh event khel sakein gy.</li>
          </ul>
        ),
      },
      {
        section: "Jungle Hunt",
        content: (
          <>
            <ul className="list-disc text-[2.5vw] pl-[2.5vw] text-white">
              <li>Yeh event ka pehla part hai.</li>
              <li>Is mein do tabs hain Jungle Hunt and Golden Hour.</li>
              <li>Jungle Hunt part mein aapko jungle mein mukhtalif animals ko pakarna hai.</li>
              <li>Jungle mein 5 tarah k wild animals hain (Lion, wolf, Tiger, leopard, cheetah).</li>
              <li>Jungle k upar ek "Weapon" hai.</li>
              <li>Weapon k upar aik "Progress Bar" hai jo uski energy level (1000 Energy)show kar rai.</li>
              <li>Jab bhi aap kisi animal ko pakarein gy, progress bar ki 1 energy kam ho jaye gi.</li>
              <li>Animals ko pakarnay k liye apko weapon ki energy recharge karni hogi.</li>
              <li>Popup message mein “Recharge” ka button nazar aayega. Us par tap kar k aap weapon recharge kar saktay hain.</li>
              <li>“Recharge " button par aik bar successful tap = 100K Hunt Points.</li>
              <li>Jab ap Recharge button par tap karen gy 100K Hunt points kaat jayengy, weapon recharge ho jayega aur aapko reward milega.</li>
              <li>Webpage par ek “CATCH” button hai jiske sath ek text input box hai jiski default value “x1” hai aur maximum “x999” hai.</li>
              <li>“Catch " button par aik bar successful tap = 30K Hunt Points.</li>
              <li>
                Jab ap“Catch” button par tap karen gy aik random animal pakra jayega, 30K Hunt points kaat jayengy, weapon ki 1 energy kam hogi aur
                aapko pakray huay animal k mutabiq reward milega.
              </li>
              <li>Jab aap animal pakarein gy to aapko reward milay ga.</li>
              <li>Golden Hour part mein har din aik khaas ghanta hoga apk liye.</li>
              <li>Golden Hour shuru hoga 16:00:00 GMT se 16:59:59 GMT tak.</li>
              <li>Golden Hour shuru hone se pehle aik countdown timer hoga jo batayega ke golden hour shuru hone mein kitna waqt baqi hai.</li>
              <li>Is hour ke doran jitnay bhi animal aap pakarein gy, unka double reward mily ga.</li>
              <li>
                Jab ap“Catch” button par tap karen gy random animal pakra jaye ga, normal reward double ho jai ga (x2), lekin weapon ki energy
                reduction utni hi hogi jitni normal time mein hogi.
              </li>
              <li>Har animal ka apna alag leaderboard hai.</li>
              <li>
                Har roz 5 mukhtalif animals mein sy har ek ka top 1 user, jo sabse zyada animals pakray ga, usay daily Beans Pot rewards milein gy.
              </li>
              <li>Leaderboard par 5 animals k buttons hain (Lion, Wolf, Tiger, Leopard & Cheetah).</li>
              <li>Jab aap in buttons par tap karein gy, toh leaderboard selected animal k mutabiq display hoga.</li>
              <li>Webpage par “My Daily Animals Caught” counter hai.</li>
              <li>Jab bhi aap kisi animal ko kamyabi sy pakarein gy usk mutabiq “My Daily Animals Caught” counter mein “1” value add ho jaye gi.</li>
              <li>“My Daily Animals Caught” counter har roz 00:00:00 GMT par reset hoga.</li>
              <li>Har animal ka top 1st user daily Beans Pot reward jeetega.</li>
              <li>
                Total spending ka 1% collect kiya jayega aur har animal k individual Beanspot mein mukhtalif percentage k mutabiq distribute kiya
                jayega. Har Beanspot mein jo beans collect hongi, wo daily us animal k leaderboard k top 1st rank user ko di jayengi (yaani har animal
                ka sab se top user).
              </li>
            </ul>
            <div className="overflow-x-auto mt-[2vw]">
              <table className="table-auto w-full text-[2.5vw] text-white border border-white">
                <thead className="bg-[#6a7b45] text-white">
                  <tr>
                    <th className="border border-white px-[2vw] py-[1vw]">Animal Name</th>
                    <th className="border border-white px-[2vw] py-[1vw]">% of total spending in beanspot</th>
                    <th className="border border-white px-[2vw] py-[1vw]">Rank</th>
                    <th className="border border-white px-[2vw] py-[1vw]">Reward</th>
                    <th className="border border-white px-[2vw] py-[1vw]">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Lion", percent: "0.3%", cost: "1%" },
                    { name: "Wolf", percent: "0.25%", cost: "" },
                    { name: "Tiger", percent: "0.2%", cost: "" },
                    { name: "Leopard", percent: "0.15%", cost: "" },
                    { name: "Cheetah", percent: "0.1%", cost: "" },
                  ].map((animal, idx) => (
                    <tr key={idx} className="text-center">
                      <td className="border border-white px-[2vw] py-[1vw]">{animal.name}</td>
                      <td className="border border-white px-[2vw] py-[1vw]">{animal.percent}</td>
                      <td className="border border-white px-[2vw] py-[1vw]">Top 1</td>
                      <td className="border border-white px-[2vw] py-[1vw]">100% of the beans pot</td>
                      <td className="border border-white px-[2vw] py-[1vw]">{animal.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ),
      },
      {
        section: "Talent Garden",
        content: (
          <ul className="list-disc text-[2.5vw] pl-[2.5vw] text-white">
            <li>Event ka yeh part sirf talents k liye hai.</li>
            <li>Webpage par “My Talent Points” counter hai.</li>
            <li>Event gift received ka 1 bean = 1 Talent Point.</li>
            <li>Webpage par ek “Blossom Clearing” display hai.</li>
            <li>“Blossom Clearing” k neeche 3 combo selection buttons (x1, x10, x100) hain.</li>
            <li>In selection buttons ke neeche ek “Bloom Petals” button hai.</li>
            <li>“Bloom Petals " button par aik bar successful tap = 30K Talent Points.</li>
            <li>Aapko pehle kisi aik combo ko select karna hoga, uske baad “Bloom Petals” button par tap karna hoga.</li>
            <li>
              Jab aap combo x1 select karein gy aur “Bloom Petals” button par kamyabi sy tap karein gy, toh 30K Talent Points kaat jayengy aur aapko
              reward milega.
            </li>
          </ul>
        ),
      },
      {
        section: "Event Gifting (Overall)",
        content: [
          {
            for: "users",
            details: (
              <ul className="list-disc pl-[2.5vw] text-[2.5vw] text-white">
                <li>Total ranking mein, top 3 users ko rewards milein gy.</li>
                <li>Rewards event khatam honay k 7 din baad tak send kiye jayen gy.</li>
              </ul>
            ),
          },
          {
            for: "talents",
            details: (
              <ul className="list-disc pl-[2.5vw] text-[2.5vw] text-white">
                <li>Total ranking mein, top 3 talents ko rewards milein gy.</li>
                <li>Rewards event khatam honay k 7 din baad tak send kiye jayen gy.</li>
              </ul>
            ),
          },
        ],
      },
    ],
  },
];
