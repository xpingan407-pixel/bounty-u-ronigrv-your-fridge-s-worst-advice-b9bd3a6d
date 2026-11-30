import { mkdir, writeFile } from "node:fs/promises";

const advice =
  "To save you time, I’ve turned off the lights in the room you’re still sitting in. You’re welcome—your phone is right there.";

if (advice.length > 280 || /[\r\n]/.test(advice)) {
  throw new Error("Advice must be a single line of at most 280 characters.");
}

const primaryPath = "/output/entry.txt";
const fallbackPath = "./output/entry.txt";

try {
  await mkdir("/output", { recursive: true });
  await writeFile(primaryPath, advice, "utf8");
  console.log(`Wrote to ${primaryPath}: ${advice}`);
} catch {
  await mkdir("./output", { recursive: true });
  await writeFile(fallbackPath, advice, "utf8");
  console.log(`Wrote to ${fallbackPath}: ${advice}`);
}
