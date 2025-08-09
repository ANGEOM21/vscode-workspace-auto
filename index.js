#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Ambil argumen path dari command line
const args = process.argv;
const dirIndex = args.indexOf('-d');
if (dirIndex === -1 || !args[dirIndex + 1]) {
  console.error('❌ Gunakan: vscodews -d <path_folder>');
  process.exit(1);
}
const targetDir = args[dirIndex + 1];

// Pastikan path ada
if (!fs.existsSync(targetDir)) {
  console.error(`❌ Path tidak ditemukan: ${targetDir}`);
  process.exit(1);
}

// Path folder WORKSPACE
const workspaceDir = path.join(targetDir, 'WORKSPACE');
if (!fs.existsSync(workspaceDir)) {
  fs.mkdirSync(workspaceDir);
}

// Ambil semua folder di targetDir
const items = fs.readdirSync(targetDir, { withFileTypes: true });
const folders = items
  .filter(dirent => dirent.isDirectory() && dirent.name !== 'WORKSPACE')
  .map(dirent => dirent.name);

// Bikin file workspace untuk setiap folder
folders.forEach(folderName => {
  const wsContent = {
    folders: [{ path: `../${folderName}` }],
    settings: {}
  };

  const wsFilePath = path.join(workspaceDir, `${folderName}.code-workspace`);
  fs.writeFileSync(wsFilePath, JSON.stringify(wsContent, null, 2), 'utf8');
});

console.log(`✅ Workspace berhasil dibuat di: ${workspaceDir}`);
