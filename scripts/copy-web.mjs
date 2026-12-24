
import { mkdir, copyFile, rm } from 'node:fs/promises';

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });

await copyFile('index.html', 'www/index.html');

try {
  await copyFile('manifest.json', 'www/manifest.json');
} catch {
  // Manifest is optional for the Android app.
}

console.log('Web files prepared successfully.');
