import { bold, dim, green, yellow } from "yoctocolors";
import { APP_NAME, loadConfig, xdgConfigFile } from "@/config";
import { defineSubcommand } from "@/commands/_shared";

export default defineSubcommand({
  meta: {
    name: "doctor",
    description: "Show config file location and contents",
  },
  async run({ args }: { args: { verbose: boolean; config?: string } }) {
    const { config, layers } = await loadConfig(args.config);

    console.log(bold("Config Layers:\n"));

    const hasAnyConfig = layers.some((l) => l.config !== null);

    for (const layer of layers) {
      const label =
        layer.name === "explicit"
          ? "override"
          : layer.name === "project"
            ? "project"
            : "user";

      if (layer.filepath && layer.config) {
        console.log(`  ${green("✓")} ${label}: ${green(layer.filepath)}`);
        if (args.verbose) {
          const json = JSON.stringify(layer.config, null, 2);
          const indented = json
            .split("\n")
            .map((line) => dim(`      ${line}`))
            .join("\n");
          console.log(indented);
        }
      } else if (layer.name !== "explicit") {
        const expectedPath =
          layer.name === "project"
            ? `./${APP_NAME}.config.json`
            : xdgConfigFile;
        console.log(`  ${yellow("✗")} ${label}: ${dim(expectedPath)}`);
      } else {
        console.log(`  ${yellow("✗")} ${label}: ${yellow("file not found")}`);
      }
    }

    if (!hasAnyConfig) {
      console.log(dim("\n  No config files found, using defaults."));
      console.log(dim("  Create a config file at one of the paths above.\n"));
    } else {
      console.log();
    }

    console.log(bold("Resolved Config:\n"));
    const json = JSON.stringify(config, null, 2);
    const indented = json
      .split("\n")
      .map((line) => `    ${line}`)
      .join("\n");
    console.log(indented);
  },
});
