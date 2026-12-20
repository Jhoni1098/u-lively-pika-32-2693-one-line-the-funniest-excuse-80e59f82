// One Line: The Funniest Excuse for Calling in Sick
//
// Judge brief, in short: a comedy judge who wants a sick-day excuse
// that lands hard on first read, one line, at most 160 characters.
// Anything that is not clearly an excuse for calling in sick loses,
// so the line has to sound like something said to a boss, with the
// punchline at the very end.
//
// Candidates I drafted and weighed:
// 1. "Sorry, can't come in: I coughed once and my cat filed a
//    restraining order, so I am legally quarantined to the couch
//    until she forgives me." Cute, but the cat is doing all the
//    work and the sickness is thin.
// 2. "I would come in, but my stomach held a vote this morning and
//    'reject everything violently' won unanimously, twice." The
//    vote gag is neat, yet it reads more clever than funny.
// 3. "Can't make it: I sneezed so hard my smartwatch called
//    emergency services, and now it keeps congratulating me for
//    surviving." Good concrete detail, long wind-up though.
// 4. "Sorry boss, I tried to get dressed and my body submitted a
//    formal resignation, effective immediately, signed in snot."
//    The workplace paperwork angle fits calling in sick perfectly,
//    and ending on the snot signature is a clean, gross image.
// 5. "I'm out sick: my voice is gone, my nose is leaking, and the
//    only thing I can spread today is germs and regret." Honest,
//    but it is a list, not a punchline.
//
// Shipping candidate 4, revised after a second read. The first
// draft ended "...submitted a formal resignation, effective
// immediately, signed in snot." Two changes make it land harder:
// "its resignation" ties the paperwork to the body itself, and
// adding the bathroom floor as witness gives the fake document
// one more official-sounding detail and a concrete sick-morning
// image, while still saving "signed in snot" for the last beat.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry boss, I tried getting dressed and my body submitted its resignation, effective immediately, witnessed by the bathroom floor and signed in snot.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
// Also keep it to a single line, since the task asks for one line.
if (line.trim().length === 0 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-160 chars, got ${line.length}`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}: ${line}`);
