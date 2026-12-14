const line: string =
  "Honest update: I said 'nearly done' at standup, finished at 6pm, then spent four hours rewriting the same two paragraphs, picturing you reading them — technically a second review, not a delay.";

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ line }));
} else {
  console.log(line);
}
