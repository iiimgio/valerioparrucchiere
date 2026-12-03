import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const distDir = path.join(projectRoot, 'dist');
const wpSourceDir = path.join(projectRoot, 'wp-theme', 'valerio-parrucchiere');
const stagingRoot = path.join(projectRoot, 'build-wp');
const stagingThemeDir = path.join(stagingRoot, 'valerio-parrucchiere');
const outputZip = path.join(projectRoot, 'valerio-parrucchiere-wp-theme.zip');

if (!fs.existsSync(distDir)) {
  console.error('Errore: cartella dist/ non trovata. Esegui prima `npm run build`.');
  process.exit(1);
}

// 1. Clean staging directory & previous zip
fs.rmSync(stagingRoot, { recursive: true, force: true });
fs.rmSync(outputZip, { force: true });
fs.mkdirSync(stagingThemeDir, { recursive: true });

// 2. Copy WordPress theme PHP/CSS templates
fs.cpSync(wpSourceDir, stagingThemeDir, { recursive: true });

// 3. Copy built Vite dist/ inside theme folder
fs.cpSync(distDir, path.join(stagingThemeDir, 'dist'), { recursive: true });

// 4. Create POSIX-compliant ZIP (forward slashes `/` for Linux WordPress hosts)
if (process.platform === 'win32') {
  const psScript = `
    $ErrorActionPreference = 'Stop'
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $sourceRoot = '${stagingRoot.replace(/'/g, "''")}'
    $zipPath = '${outputZip.replace(/'/g, "''")}'
    $zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
      Get-ChildItem -Path $sourceRoot -Recurse -File -Force | ForEach-Object {
        $rel = $_.FullName.Substring($sourceRoot.Length + 1).Replace('\\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
      }
    } finally {
      $zip.Dispose()
    }
  `;
  execFileSync('powershell.exe', ['-NoProfile', '-Command', psScript], {
    stdio: 'inherit',
  });
} else {
  execFileSync('zip', ['-r', outputZip, 'valerio-parrucchiere'], {
    cwd: stagingRoot,
    stdio: 'inherit',
  });
}

// 5. Clean temporary staging folder
fs.rmSync(stagingRoot, { recursive: true, force: true });

const stats = fs.statSync(outputZip);
const sizeKb = (stats.size / 1024).toFixed(1);
console.log(`\n✓ Tema WordPress generato con successo: ${outputZip} (${sizeKb} KB)`);
