const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const { nodeExternalsPlugin } = require('esbuild-node-externals');

const filesToCopy = ['package.json', 'config.js', 'dockerfile', 'db.js', '.env.test', '.env.production', '.env.development'];
const foldersToCopy = ['uploads', 'config', 'migrations', 'models'];

function copyFolderSync(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  fs.readdirSync(src).forEach((item) => {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      copyFolderSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

esbuild.build({
  entryPoints: ['app.js'],
  platform: 'node',
  outfile: 'dist/app.js',
  minify: true,
  plugins: [nodeExternalsPlugin()],
   bundle: true,
  external: [
    "sequelize",
    "pg",
    "pg-hstore",
   
  ],

}).then(() => {
  filesToCopy.forEach((filename) => {
    const source = path.resolve(__dirname, filename);
    const dest = path.resolve(__dirname, 'dist', filename);
    try {
      fs.copyFileSync(source, dest);
      console.log(` ${filename} copied to dist/`);
    } catch (err) {
      console.error(` Failed to copy ${filename}:`, err);
    }
  });

  foldersToCopy.forEach((folder) => {
    const source = path.resolve(__dirname, folder);
    const dest = path.resolve(__dirname, 'dist', folder);
    try {
      copyFolderSync(source, dest);
      console.log(` Folder "${folder}" copied to dist/`);
    } catch (err) {
      console.error(` Failed to copy folder "${folder}":`, err);
    }
  });

  console.log('Build complete.');
}).catch((err) => {
  console.error(' Build failed:', err);
  process.exit(1);
});
