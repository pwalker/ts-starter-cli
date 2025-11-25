#!/usr/bin/env node
import { defineCommand, runMain } from "citty";
import greet from "@/commands/greet";
import doctor from "@/commands/doctor";
import { sharedArgs } from "@/commands/_shared";

const main = defineCommand({
  meta: {
    name: "mycli",
    description: "My CLI application",
    version: "0.1.0",
  },
  args: sharedArgs,
  subCommands: {
    greet,
    doctor,
  },
});

runMain(main);
