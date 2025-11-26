import app from "./app";
import chalk from "chalk";
import { serverConfig } from "./config/server.config";

const port = serverConfig.APP_PORT;

app.listen(port, () => {
  console.log("=============================================");
  console.log(
    `✨ Server running on ${chalk.blue(`http://localhost:${port}`)} ✨`
  );
  console.log("=============================================");
});
