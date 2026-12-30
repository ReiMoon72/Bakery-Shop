import { userLoggingOut } from "../../controller/Logout.controller.js";

export default defineEventHandler(async (event) => {
  return await userLoggingOut(event);
});
