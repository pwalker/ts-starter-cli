import { setTimeout } from "node:timers/promises";
import { defineCommand } from "citty";
import ora from "ora";
import { green, bold } from "yoctocolors";
import { formatGreeting } from "../utils";

export default defineCommand({
  meta: {
    name: "greet",
    description: "Say hello",
  },
  args: {
    name: {
      type: "positional",
      description: "Name to greet",
      required: false,
      default: "World",
    },
  },
  async run({ args }) {
    const spinner = ora("Preparing greeting...").start();

    await setTimeout(1000);

    const message = formatGreeting(bold(args.name));
    spinner.succeed(green(message));
  },
});
