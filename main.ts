const line: string =
  "My honest update: I had the work done at 6pm, then spent four hours rewriting the same two paragraphs because I was afraid you would read them, which is technically a second review, not a delay.";

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ line }));
} else {
  console.log(line);
}
