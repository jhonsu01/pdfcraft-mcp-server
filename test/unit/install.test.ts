import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and PDFCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds pdfcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\PdfCraft\\pdfcraft-cli.exe').cli).toBe('C:\\Program Files\\PdfCraft\\pdfcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\PdfCraft\\pdfcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\PdfCraft\\pdfcraft-cli.exe');
  });
  it('takes PDFCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\PdfCraft\\pdfcraft-cli.exe';
    expect(win(cli, { PDFCRAFT_DIR: 'D:\\Tools\\PdfCraft' }).cli).toBe(cli);
  });
  it('still takes PDFCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\PdfCraft\\pdfcraft-cli.exe';
    expect(win(cli, { PDFCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ PDFCRAFT_DIR: '/Applications/PdfCraft.app' }, (p) => p === '/Applications/PdfCraft.app/Contents/MacOS/pdfcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/PdfCraft.app/Contents/MacOS/pdfcraft-cli');
  });
});
