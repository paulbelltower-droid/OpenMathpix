import sharp from 'sharp';
import { extname } from 'node:path';
import { latexFormulas } from '../shared/latex-copy';
import {
  IMAGE_DPI_DEFAULT,
  IMAGE_DPI_MAX,
  IMAGE_DPI_MIN,
  JPEG_QUALITY_DEFAULT,
  JPEG_QUALITY_MAX,
  JPEG_QUALITY_MIN,
} from '../shared/image-settings';

/** Pixels per em in the image: a little larger than body text, sharp at 2× for slides. */
const EM_PX = 20;
/** Margin around the formula, in MathJax units (thousandths of an em). */
const MARGIN = 200;
export const MAX_IMAGE_LATEX = 20_000;
export const RENDER_ERROR =
  'This LaTeX cannot be turned into an image. Check the source for errors.';

export type FormulaImageFormat = 'png' | 'jpeg' | 'tiff' | 'svg';
export type FormulaRasterFormat = Exclude<FormulaImageFormat, 'svg'>;

export interface FormulaRasterOptions {
  /** Target print density, 72-600 DPI. */
  dpi?: number;
  /** JPEG quality, 1-100. */
  jpegQuality?: number;
  /** Compress TIFF with LZW (default); false writes an uncompressed TIFF. */
  tiffLzw?: boolean;
}

let convert: Promise<(latex: string) => string> | undefined;

// MathJax (about 2.5 MB of code) is loaded on first use, not at every start.
function converter(): Promise<(latex: string) => string> {
  convert ??= createConverter().catch((error: unknown) => {
    convert = undefined;
    throw error;
  });
  return convert;
}

async function createConverter(): Promise<(latex: string) => string> {
  const [{ mathjax }, { TeX }, { SVG }, { liteAdaptor }, { RegisterHTMLHandler }, { AllPackages }] =
    await Promise.all([
      import('mathjax-full/js/mathjax.js'),
      import('mathjax-full/js/input/tex.js'),
      import('mathjax-full/js/output/svg.js'),
      import('mathjax-full/js/adaptors/liteAdaptor.js'),
      import('mathjax-full/js/handlers/html.js'),
      import('mathjax-full/js/input/tex/AllPackages.js'),
    ]);
  const adaptor = liteAdaptor();
  RegisterHTMLHandler(adaptor);
  const tex = new TeX({
    // No packages that load code on demand, and unknown commands are errors, not red text.
    packages: AllPackages.filter((name) => !['autoload', 'require', 'noundefined'].includes(name)),
    formatError: (_jax: unknown, error: Error) => {
      throw error;
    },
  });
  // Glyphs as paths, so the file looks the same without MathJax fonts installed.
  const document = mathjax.document('', {
    InputJax: tex,
    OutputJax: new SVG({ fontCache: 'none' }),
  });
  return (latex) => adaptor.innerHTML(document.convert(latex, { display: true }));
}

/** A standalone SVG of the formula(s): black glyphs, pixel size, small margin. */
export async function formulaSvg(latex: string): Promise<string> {
  if (typeof latex !== 'string' || latex.length > MAX_IMAGE_LATEX) throw new Error(RENDER_ERROR);
  const formulas = latexFormulas(latex);
  if (!formulas.length) throw new Error(RENDER_ERROR);
  const source =
    formulas.length === 1
      ? formulas[0]
      : `\\begin{gathered}${formulas.join('\\\\')}\\end{gathered}`;
  const render = await converter();
  let svg: string;
  try {
    svg = render(source);
  } catch {
    throw new Error(RENDER_ERROR);
  }
  const box = /viewBox="([^"]+)"/.exec(svg)?.[1].split(/\s+/).map(Number);
  if (!box || box.length !== 4 || box.some((value) => !Number.isFinite(value))) {
    throw new Error(RENDER_ERROR);
  }
  const [x, y, width, height] = [
    box[0] - MARGIN,
    box[1] - MARGIN,
    box[2] + 2 * MARGIN,
    box[3] + 2 * MARGIN,
  ];
  const px = (units: number) => `${((units / 1000) * EM_PX).toFixed(2)}px`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n${svg
    .replace(/ style="[^"]*"/, '')
    .replace(/ width="[^"]*"/, ` width="${px(width)}"`)
    .replace(/ height="[^"]*"/, ` height="${px(height)}"`)
    .replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${width} ${height}"`)
    .replace(/currentColor/g, '#000000')}\n`;
}

function clampInteger(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

/** The format implied by a save-dialog path, or undefined for an unsupported extension. */
export function formulaImageFormatForPath(filePath: string): FormulaImageFormat | undefined {
  switch (extname(filePath).toLowerCase()) {
    case '.png':
      return 'png';
    case '.jpg':
    case '.jpeg':
      return 'jpeg';
    case '.tif':
    case '.tiff':
      return 'tiff';
    case '.svg':
      return 'svg';
    default:
      return undefined;
  }
}

/** A greyscale PNG/JPEG/TIFF on white, rendered for the chosen print density. */
export async function formulaRasterImage(
  latex: string,
  format: FormulaRasterFormat,
  options: FormulaRasterOptions = {},
): Promise<Buffer> {
  const dpi = resolvedDpi(options.dpi);
  const quality = clampInteger(
    options.jpegQuality ?? JPEG_QUALITY_DEFAULT,
    JPEG_QUALITY_MIN,
    JPEG_QUALITY_MAX,
    JPEG_QUALITY_DEFAULT,
  );
  const tiffLzw = options.tiffLzw ?? true;
  const image = sharp(Buffer.from(await formulaSvg(latex)), { density: dpi })
    .flatten({ background: '#ffffff' })
    .toColourspace('b-w')
    .withDensity(dpi);
  if (format === 'png') return image.png().toBuffer();
  if (format === 'jpeg') return image.jpeg({ quality }).toBuffer();
  return image.tiff({ compression: tiffLzw ? 'lzw' : 'none' }).toBuffer();
}

function resolvedDpi(value: number | undefined): number {
  return clampInteger(value ?? IMAGE_DPI_DEFAULT, IMAGE_DPI_MIN, IMAGE_DPI_MAX, IMAGE_DPI_DEFAULT);
}

export interface FormulaClipboardImage {
  /** Greyscale PNG with the chosen DPI; used as the PNG clipboard format. */
  png: Buffer;
  /** 8-bit greyscale DIB with the chosen DPI; used as CF_DIB for Windows apps. */
  dib: Buffer;
}

/**
 * A greyscale formula image for the clipboard. Windows applications read CF_DIB, so the DIB
 * carries the physical density explicitly. Both representations share the same pixels and DPI.
 */
export async function formulaClipboardImage(
  latex: string,
  options: FormulaRasterOptions = {},
): Promise<FormulaClipboardImage> {
  const dpi = resolvedDpi(options.dpi);
  const png = await formulaRasterImage(latex, 'png', { ...options, dpi });
  const { data, info } = await sharp(png)
    .toColourspace('b-w')
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (info.channels !== 1) throw new Error(RENDER_ERROR);
  return { png, dib: greyscaleDib(data, info.width, info.height, dpi) };
}

function greyscaleDib(pixels: Buffer, width: number, height: number, dpi: number): Buffer {
  const stride = (width + 3) & ~3;
  const header = Buffer.alloc(40);
  header.writeUInt32LE(40, 0);
  header.writeInt32LE(width, 4);
  header.writeInt32LE(height, 8);
  header.writeUInt16LE(1, 12);
  header.writeUInt16LE(8, 14);
  header.writeUInt32LE(0, 16);
  header.writeUInt32LE(stride * height, 20);
  const pixelsPerMeter = Math.round(dpi / 0.0254);
  header.writeInt32LE(pixelsPerMeter, 24);
  header.writeInt32LE(pixelsPerMeter, 28);
  header.writeUInt32LE(256, 32);
  header.writeUInt32LE(256, 36);
  const palette = Buffer.alloc(256 * 4);
  for (let value = 0; value < 256; value++) {
    palette[value * 4] = value;
    palette[value * 4 + 1] = value;
    palette[value * 4 + 2] = value;
  }
  const body = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const source = y * width;
    const target = (height - 1 - y) * stride;
    pixels.copy(body, target, source, source + width);
  }
  return Buffer.concat([header, palette, body]);
}

/** A greyscale PNG on white (readable in dark chat themes too), rendered at `scale`× pixel density. */
export async function formulaPng(latex: string, scale = 2): Promise<Buffer> {
  return formulaRasterImage(latex, 'png', { dpi: 96 * scale });
}
