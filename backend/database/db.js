// db.js
import mysql from "mysql2";

// create a connection to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "jas_2011", // your real MySQL password
  database: "travel_blog",
});

// connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL (travel_blog)");
  }
});

export default db; // ✅ use ES module export
