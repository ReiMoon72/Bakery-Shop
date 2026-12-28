import { userLogin } from "../../controller/LoginUser.controller.js";

export default defineEventHandler(async (event) => {
  return await userLogin(event);
});
