import { getFetchUsernameUser } from "../../controller/UserFetch.controller";

export default defineEventHandler(async (event) => {
  return await getFetchUsernameUser(event);
});
