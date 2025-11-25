# ts-starter-cli

TypeScript CLI starter template with modern tooling and best practices.

## Features

- **CLI framework** - [citty](https://github.com/unjs/citty) for subcommands and argument parsing
- **Config system** - cosmiconfig for loading user/project configs from multiple sources
- **Bundled output** - tsdown bundles to single executable, no node_modules needed
- **Shared arguments** - common args (e.g. `--verbose`, `--config`) available to all commands
- **Testing** - vitest setup with example tests

## Getting started

- **Entry point:** `src/cli.ts` - main CLI definition and subcommand registration
- **Example command:** `src/commands/greet.ts` - demonstrates args, config, spinners, colors
- **Config loading:** `src/config.ts` - how to load and merge user configurations
- **Shared args:** `src/commands/_shared.ts` - defining arguments available to all commands

Run `pnpm dev greet` to try it out.
