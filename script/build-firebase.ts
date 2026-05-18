import { build as viteBuild } from "vite";
import { rm, cp } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

async function buildForFirebase() {
  // Clean dist folder
  await rm("dist", { recursive: true, force: true });

  console.log("Building client for Firebase Hosting...");
  await viteBuild();

  // Copy assets folder to dist/public/assets
  const assetsSource = path.resolve(process.cwd(), "assets");
  const assetsDest = path.resolve(process.cwd(), "dist/public/assets");
  
  if (existsSync(assetsSource)) {
    console.log("Copying assets folder...");
    await cp(assetsSource, assetsDest, { recursive: true });
    console.log("✅ Assets copied to dist/public/assets");
  }

  // Copy resume.pdf to dist/public
  const resumeSource = path.resolve(process.cwd(), "resume.pdf");
  const resumeDest = path.resolve(process.cwd(), "dist/public/resume.pdf");
  
  if (existsSync(resumeSource)) {
    console.log("Copying resume.pdf...");
    await cp(resumeSource, resumeDest);
    console.log("✅ Resume copied to dist/public/resume.pdf");
  }

  console.log("\n✅ Build complete! Ready for Firebase deployment.");
  console.log("📁 Output directory: dist/public");
}

buildForFirebase().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});






