import { mkdir, writeFile } from "node:fs/promises";

const text = "I don't jam. I just stop believing in your document.";
const outDir = "/output";
const outFile = "/output/entry.txt";

function validateOutput(value: string): void {
  if (value.length === 0) {
    throw new Error("Validation failed: output text must not be empty.");
  }
  if (value.length > 240) {
    throw new Error(
      `Validation failed: output text is ${value.length} characters; maximum allowed is 240.`,
    );
  }
  if (value.trim().length === 0) {
    throw new Error("Validation failed: output text must not be whitespace only.");
  }
}

try {
  validateOutput(text);
  await mkdir(outDir, { recursive: true });
  await writeFile(outFile, text, "utf8");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry output to ${outFile}: ${message}`);
  process.exit(1);
}
