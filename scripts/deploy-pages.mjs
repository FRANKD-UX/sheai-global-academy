import { deployment } from "../deployment.config.mjs";
import { auditDeployment } from "./verify-deployment.mjs";
import fs from "node:fs";
import { auditProductionHtml } from "./production-html.mjs";
import { routes } from "./routes.mjs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
if (!fs.existsSync("dist/.nojekyll") || !fs.existsSync("dist/404.html"))
  throw new Error("Run npm run build:pages before deploying.");
auditProductionHtml({ ...deployment(), routes });
auditDeployment();
const run = (args, cwd = process.cwd()) =>
  execFileSync(
    "git",
    [
      "-c",
      "http.version=HTTP/1.1",
      "-c",
      "credential.helper=!gh auth git-credential",
      ...args,
    ],
    { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  ).trim();
const remote = run(["remote", "get-url", "origin"]);
const author = run(["config", "user.name"]);
const email = run(["config", "user.email"]);
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "sheai-pages-"));
try {
  run(["init", "-b", "gh-pages"], temporary);
  run(["remote", "add", "origin", remote], temporary);
  run(["config", "user.name", author], temporary);
  run(["config", "user.email", email], temporary);
  if (run(["ls-remote", "origin", "refs/heads/gh-pages"])) {
    run(["fetch", "--depth=1", "origin", "gh-pages"], temporary);
    run(["checkout", "-B", "gh-pages", "FETCH_HEAD"], temporary);
  }
  for (const file of fs.readdirSync(temporary)) {
    if (file !== ".git")
      fs.rmSync(path.join(temporary, file), { recursive: true, force: true });
  }
  fs.cpSync(path.resolve("dist"), temporary, { recursive: true });
  run(["add", "-A"], temporary);
  if (!run(["status", "--porcelain"], temporary)) {
    console.log("GitHub Pages already matches this build.");
    process.exitCode = 0;
  } else {
    run(["commit", "-m", "Deploy verified SHE.AI static frontend"], temporary);
    console.log(
      run(["push", "origin", "gh-pages:gh-pages"], temporary) ||
        "Published static build to gh-pages.",
    );
  }
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
