const express = require("express");
const app = express();
const PORT = 3005;
const db = require("./models");
const teamRouter = require("./routes/team");
const playerRouter = require("./routes/player");
const matchRouter = require("./routes/match");

app.use(express.json());
app.use("/api/team", teamRouter);
app.use("/api/player", playerRouter);
app.use("/api/match", matchRouter);

db.sequelize.sync().then(() => {
  app.listen(PORT, () =>
    console.log(`Server Running at http://localhost:${PORT}`)
  );
});
