import mysql from "mysql2/promise";

let pool;

export const getDatabase = () => {
  const configuration = useRuntimeConfig();

  if (!pool) {
    pool = mysql.createPool({
      host: configuration.dbHost,
      user: configuration.dbUser,
      password: configuration.dbPassword,
      database: configuration.dbName,
      port: Number(configuration.dbPort),
      connectionLimit: 10,
    });
  }
  return pool;
};
