#!/usr/bin/env node
const [, , cmd, kind, name] = process.argv;
if (cmd === "new" && kind === "service" && name) {
  console.log(`Scaffolding service: ${name}`);
} else {
  console.log("usage: devkit new service <name>");
  process.exit(1);
}
