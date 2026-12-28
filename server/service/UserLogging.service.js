import { loginUserAccount } from "../model/UserLogin.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function userLoginAccount(userEmail, userPassword) {
  const config = useRuntimeConfig();

  //Finding the user i the datebase or a admin
  const user = await loginUserAccount(userEmail);

  //Find the user, if there are no user to found, this will run.
  if (!user) {
    throw new Error("Invalid Credencial, Please try again");
  }

  //Compare the password hash in the database to login
  const passwordToCompare = await bcrypt.compare(userPassword, user.password);

  //If the user have no password, this will show up a error of 500
  if (!passwordToCompare) {
    throw new Error("Invalid Password Creadencials");
  }

  const jwtAuth = jwt.sign(
    {
      id: user.user_id,
      email: user.email,
      role: user.role,
    },
    config.jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  return {
    user_id: user.user_id,
    userFullName: user.username,
    userEmail: user.email,
    role: user.role,
    jwtAuth,
  };
}
