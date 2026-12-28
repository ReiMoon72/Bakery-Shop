import { getDatabase } from "../utils/databaseConfig.js";

//This just check if the user is already existing in the databsae. The Email
export async function checkUserFind(userEmail) {
  const pool = getDatabase();

  //This will check if the user is already existing in the database.
  const [checkingUser] = await pool.execute(
    "SELECT user_id FROM users WHERE email = ?",
    [userEmail],
  );

  return checkingUser[0];
}

//This will signin area, where the users data will be inputed in the database.
export async function createUsersData(userFullName, userEmail, userPassword) {
  const pool = getDatabase();

  const [insertedDatas] = await pool.execute(
    `INSERT INTO users (username, password, email)
    VALUES (?, ?, ?)
    `,
    [userFullName, userEmail, userPassword],
  );

  return insertedDatas.insertId;
}
