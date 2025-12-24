// sync-assets.js
const { copyFileSync, rmSync, readdirSync, mkdirSync } = require("fs");
const { join } = require("path");

const outDir = join(__dirname, "out");
const assetsDir = join(__dirname, "../assets");

// 清空 assets
rmSync(assetsDir, { recursive: true, force: true });
mkdirSync(assetsDir, { recursive: true });

function copyDir(src, dest) {
  readdirSync(src, { withFileTypes: true }).forEach(dirent => {
    const srcPath = join(src, dirent.name);
    const destPath = join(dest, dirent.name);
    if (dirent.isDirectory()) {
      mkdirSync(destPath, { recursive: true });
      copyDir(srcPath, destPath);
    } else {
      copyFileSync(srcPath, destPath);
    }
  });
}

copyDir(outDir, assetsDir);
console.log("Sync completed: out/ → ../assets/");
