import { getFetchUsernameUser } from "../../controller/UserFetch.controller.js";

export default defineEventHandler(async (event) => {
  return await getFetchUsernameUser(event);
});
