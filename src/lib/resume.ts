import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const file = join(process.cwd(), "public", "resume.pdf");

/** Link to the resume, or null until a real PDF exists at public/resume.pdf. Read at build time. */
export const resumeHref =
  existsSync(file) && readFileSync(file).subarray(0, 5).toString() === "%PDF-" ? "/resume.pdf" : null;
