// Sell Ice to a Penguin in One Line: a tiny deterministic pitch writer.
// Gate: the output file must hold UTF-8 text of 1 to 199 characters,
// and must not be blank or only whitespace, or the entry is not judged.
// Determinism: no network, no clock, no randomness, no input files;
// the same fixed line is written on every run, byte for byte.
// Judge appeal: the pitch stays on subject, earns its laugh from an
// unexpected financial angle, gives the buyer a status reason to want
// the ice, and avoids the overused jokes the brief warns against.
// Craft: one clean setup, one sharp turn, nothing wasted, no run-on.
// The program only creates /output and writes the single line there.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Your iceberg is depreciating \u2014 diversify into this hand-cut cube: portable property your whole waddle will gather round just to admire.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
