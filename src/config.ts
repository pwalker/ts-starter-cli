import { join } from "node:path";
import { cosmiconfig } from "cosmiconfig";
import { defu } from "defu";
import envPaths from "env-paths";

export const APP_NAME = "mycli";

export interface Config {
  timeout: number;
}

const defaults: Config = {
  timeout: 1000,
};

export const paths = envPaths(APP_NAME, { suffix: "" });

const explorer = cosmiconfig(APP_NAME, {
  searchPlaces: [
    "package.json",
    `.${APP_NAME}rc`,
    `.${APP_NAME}rc.json`,
    `.${APP_NAME}rc.js`,
    `.${APP_NAME}rc.cjs`,
    `${APP_NAME}.config.json`,
    `${APP_NAME}.config.js`,
    `${APP_NAME}.config.cjs`,
  ],
});

// XDG config file location
export const xdgConfigFile = join(paths.config, "config.json");

export interface ConfigLayer {
  name: string;
  filepath: string | null;
  config: Partial<Config> | null;
}

export interface LoadConfigResult {
  config: Config;
  layers: ConfigLayer[];
}

async function loadFile(filepath: string): Promise<Partial<Config> | null> {
  try {
    const result = await explorer.load(filepath);
    return result?.config ?? null;
  } catch {
    return null;
  }
}

export async function loadConfig(
  configPath?: string,
): Promise<LoadConfigResult> {
  const layers: ConfigLayer[] = [];

  if (configPath) {
    // Explicit path provided - only use that file
    const config = await loadFile(configPath);
    layers.push({ name: "explicit", filepath: configPath, config });
  } else {
    // Load project config (cwd and parents)
    const projectResult = await explorer.search();
    layers.push({
      name: "project",
      filepath: projectResult?.filepath ?? null,
      config: projectResult?.config ?? null,
    });

    // Load user config (XDG)
    const userConfig = await loadFile(xdgConfigFile);
    layers.push({
      name: "user",
      filepath: userConfig ? xdgConfigFile : null,
      config: userConfig,
    });
  }

  // Merge layers: first layer wins (project > user > defaults)
  const configs = layers
    .filter((l) => l.config !== null)
    .map((l) => l.config as Partial<Config>);

  const config = defu({}, ...configs, defaults) as Config;

  return { config, layers };
}
