import sql from "../db.js"

export const create = async (userObj) => {
  return sql`INSERT INTO users ${sql(userObj)} RETURNING *`
}

export const getList = async () => {
  // await sql`CREATE TYPE gender AS ENUM('male', 'female', 'other')`
  // await sql`CREATE TABLE users (
  //   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  //   name VARCHAR(255) NOT NULL,
  //   email VARCHAR(255) NOT NULL UNIQUE,
  //   password VARCHAR(255) NOT NULL,
  //   birthdate DATE NOT NULL,
  //   gender gender NOT NULL,
  //   country VARCHAR(255),
  //   created_at TIMESTAMP DEFAULT NOW()
  // )`

  return sql`SELECT * FROM users ORDER BY created_at`
}

export const getAnalytics = async () => {
  const [[countAndAvgAge], genderCount] = await Promise.all([
    sql`SELECT COUNT(*), AVG(EXTRACT(YEAR FROM AGE(CURRENT_DATE, birthdate))) AS age FROM users`,
    sql`SELECT gender, COUNT(*) FROM users GROUP BY gender`
  ])
  const { count, age: avgAge } = countAndAvgAge

  return {
    count: Number(count),
    avgAge,
    genderCount
  }
}

