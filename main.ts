// Incoming message from management. Management has whiskers.
import fs from "node:fs/promises";
import { join } from "node:path";

const catText =
  "Human, the hallway is haunted by an empty bowl; I have investigated by sitting in it. Send snacks.";

async function deliver(message: string): Promise<string> {
  const inbox = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await fs.mkdir(inbox, { recursive: true });
  const thread = join(inbox, "entry.txt");
  await fs.writeFile(thread, message + "\n", "utf8");
  return thread;
}

const threadPath = await deliver(catText);
const received = (await fs.readFile(threadPath, "utf8")).trimEnd();
if (!received.startsWith("Human,")) throw new Error("The cat forgot to address its staff.");
if (!received.endsWith("Send snacks.")) throw new Error("The demand did not survive delivery.");
if (received.length > 120) throw new Error(`Cat text is ${received.length} characters; limit 120.`);

console.log(received);
console.log(`Received ${received.length} characters at ${threadPath}; no reply will satisfy.`);
