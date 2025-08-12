export const enviroment = "test";
export const local = true;
var baseURL;
var user;
if (enviroment === "test") {
  user = {
    uid: 596492375,
    token: "A18005877B977C4B589E7EF1CCC9FE5CD7",
  };
  baseURL = "http://test.stkar.com";
} else {
  user = {
    uid: 0,
    token: undefined,
  };
  baseURL = "https://www.streamkar.net";
}
export { baseURL, user };
