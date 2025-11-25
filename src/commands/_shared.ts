import { defineCommand, type ArgsDef } from "citty";

export const sharedArgs = {
  verbose: {
    type: "boolean",
    alias: "v",
    description: "Enable verbose output",
    default: false,
  },
  config: {
    type: "string",
    alias: "c",
    description: "Path to config file",
  },
} satisfies ArgsDef;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function defineSubcommand(config: any) {
  return defineCommand({
    ...config,
    args: { ...sharedArgs, ...config.args },
  });
}
