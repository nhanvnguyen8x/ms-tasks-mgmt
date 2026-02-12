require("dotenv").config();
const app = require("./app");
const prisma = require("./config/prisma");

prisma.$connect()
    .then(() => console.log("Connected to Postgres"))
    .catch(err => console.error("Connect to DB has error", err));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});