// One line about deploying on a Friday. The joke is the reclassification:
// a bug that cannot be taken back becomes next quarter's marketing plan.
const line =
  "My Friday deploy emailed 12,000 customers a 90% discount code. " +
  "They spent it all weekend. Marketing now wants it in the Q3 plan.";

function check(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("the line is empty");
  if (trimmed.length > 140) throw new Error(`line is ${trimmed.length} chars, over the 140 cap`);
  if (trimmed.includes("\n")) throw new Error("must stay on one line");
  if (!/friday/i.test(trimmed)) throw new Error("the brief asks for a Friday deploy");
  return trimmed;
}

function sentences(text: string): string[] {
  return text.split(/(?<=\.)\s+/).filter((s) => s.trim().length > 0);
}

function verify(text: string): string {
  const clean = check(text);
  const parts = sentences(clean);
  if (parts.length < 2) throw new Error("the closer needs its own beat");
  const closer = parts[parts.length - 1];
  if (!/Q3 plan/.test(closer)) throw new Error("closer lost the reclassification");
  if (!/\d/.test(clean)) throw new Error("the damage needs a number");
  const readBack = [clean].join("");
  if (readBack !== clean) throw new Error("read-back mismatch");
  return readBack;
}

const out = verify(line);
console.log(out);
