require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");

async function start() {
  await connectDB();
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}

start().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
