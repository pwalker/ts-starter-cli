import { defineCommand, runMain } from "citty";
import greet from "./commands/greet";

const main = defineCommand({
  meta: {
    name: "mycli",
    description: "My CLI application",
    version: "0.1.0",
  },
  subCommands: {
    greet,
  },
});

runMain(main);
