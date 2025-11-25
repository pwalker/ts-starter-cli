import { setTimeout } from "node:timers/promises";
import ora from "ora";
import { green, bold, dim } from "yoctocolors";
import { formatGreeting } from "@/utils";
import { loadConfig } from "@/config";
import { defineSubcommand } from "@/commands/_shared";

export default defineSubcommand({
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
  async run({
    args,
  }: {
    args: { name: string; verbose: boolean; config?: string };
  }) {
    const { config } = await loadConfig(args.config);
    const start = performance.now();
    const spinner = ora("Preparing greeting...").start();

    await setTimeout(config.timeout);

    const message = formatGreeting(bold(args.name));
    spinner.succeed(green(message));

    if (args.verbose) {
      const elapsed = (performance.now() - start).toFixed(0);
      console.log(dim(`  Completed in ${elapsed}ms`));
    }
  },
});
