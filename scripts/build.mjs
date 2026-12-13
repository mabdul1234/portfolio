// Builds the Tina editor only when Tina Cloud is connected, so the site deploys either way.
import { execSync } from "child_process";
const run = (c) => execSync(c, { stdio: "inherit" });
if (process.env.NEXT_PUBLIC_TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  run("npx tinacms build");
} else {
  console.log("Tina Cloud not connected yet: building the site without the /admin editor.");
}
run("npx next build");
