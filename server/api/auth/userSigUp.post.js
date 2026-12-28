import { createUserSignUp } from "../../controller/userCreate.controller.js";

export default defineEventHandler(async (event) => {
  return await createUserSignUp(event);
});
