import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { clipboard, nativeImage } from 'electron';
import { formulaClipboardImage } from './formula-image';

const execFileAsync = promisify(execFile);

/**
 * Windows apps consume CF_DIB, whose header carries the DPI. Electron's clipboard.writeImage
 * writes a 32-bit DIB with no density, so the image pastes at the wrong physical size. Set a
 * real greyscale DIB (plus a greyscale PNG) through the Windows clipboard instead.
 */
const WINDOWS_CLIPBOARD_COMMAND = [
  'Add-Type -AssemblyName System.Windows.Forms',
  '$data = New-Object System.Windows.Forms.DataObject',
  '$dib = [System.IO.File]::ReadAllBytes($env:OPENMATHPIX_CLIPBOARD_DIB)',
  '$png = [System.IO.File]::ReadAllBytes($env:OPENMATHPIX_CLIPBOARD_PNG)',
  '$data.SetData([System.Windows.Forms.DataFormats]::Dib, [System.IO.MemoryStream]::new($dib))',
  "$data.SetData('PNG', [System.IO.MemoryStream]::new($png))",
  '[System.Windows.Forms.Clipboard]::SetDataObject($data, $true)',
].join('; ');

export async function copyFormulaImageToClipboard(latex: string, dpi: number): Promise<void> {
  const { png, dib } = await formulaClipboardImage(latex, { dpi });
  if (process.platform !== 'win32') {
    clipboard.writeImage(nativeImage.createFromBuffer(png));
    return;
  }
  const directory = await mkdtemp(join(tmpdir(), 'openmathpix-clipboard-'));
  try {
    const pngPath = join(directory, 'formula.png');
    const dibPath = join(directory, 'formula.dib');
    await writeFile(pngPath, png);
    await writeFile(dibPath, dib);
    const powershell = join(
      process.env.SystemRoot ?? 'C:\\Windows',
      'System32',
      'WindowsPowerShell',
      'v1.0',
      'powershell.exe',
    );
    await execFileAsync(
      powershell,
      [
        '-NoLogo',
        '-NoProfile',
        '-NonInteractive',
        '-Sta',
        '-WindowStyle',
        'Hidden',
        '-Command',
        WINDOWS_CLIPBOARD_COMMAND,
      ],
      {
        windowsHide: true,
        timeout: 30_000,
        env: {
          ...process.env,
          OPENMATHPIX_CLIPBOARD_PNG: pngPath,
          OPENMATHPIX_CLIPBOARD_DIB: dibPath,
        },
      },
    );
  } catch {
    // A restricted PowerShell environment should not make Copy Image fail outright.
    clipboard.writeImage(nativeImage.createFromBuffer(png));
  } finally {
    await rm(directory, { recursive: true, force: true }).catch(() => undefined);
  }
}
