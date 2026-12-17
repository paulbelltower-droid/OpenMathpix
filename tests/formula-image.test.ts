import assert from 'node:assert/strict';
import { test } from 'node:test';
import sharp from 'sharp';
import {
  formulaClipboardImage,
  formulaImageFormatForPath,
  formulaRasterImage,
  formulaSvg,
} from '../src/main/formula-image';
import { IMAGE_DPI_DEFAULT, JPEG_QUALITY_DEFAULT } from '../src/shared/image-settings';

const latex = String.raw`\Delta W_{p}=\sum_{i=1}^{n}U_{i}\cdot I_{i}\cdot \cos\varphi_{i}\cdot t_{i}\cdot n_{i}\,.`;

test('formula image formats follow the selected file extension', () => {
  assert.equal(formulaImageFormatForPath('formula.png'), 'png');
  assert.equal(formulaImageFormatForPath('formula.PNG'), 'png');
  assert.equal(formulaImageFormatForPath('formula.jpg'), 'jpeg');
  assert.equal(formulaImageFormatForPath('formula.jpeg'), 'jpeg');
  assert.equal(formulaImageFormatForPath('formula.tif'), 'tiff');
  assert.equal(formulaImageFormatForPath('formula.TIFF'), 'tiff');
  assert.equal(formulaImageFormatForPath('formula.svg'), 'svg');
  assert.equal(formulaImageFormatForPath('formula.gif'), undefined);
  assert.equal(formulaImageFormatForPath('formula'), undefined);
});

test('PNG, JPEG and TIFF exports are greyscale with a white background and DPI metadata', async () => {
  assert.equal(JPEG_QUALITY_DEFAULT, 95);
  assert.equal(IMAGE_DPI_DEFAULT, 300);
  assert.match(await formulaSvg(latex), /<svg/);
  for (const format of ['png', 'jpeg', 'tiff'] as const) {
    const image = await formulaRasterImage(latex, format, { dpi: 300, jpegQuality: 95 });
    const meta = await sharp(image).metadata();
    assert.equal(meta.format, format);
    assert.equal(meta.density, 300);
    assert.equal(meta.space, 'b-w');
    assert.equal(meta.channels, 1);
    assert.ok(meta.width! > 0 && meta.height! > 0);
    const corner = await sharp(image)
      .extract({ left: 0, top: 0, width: 1, height: 1 })
      .raw()
      .toBuffer();
    assert.ok(corner[0] >= 250, `${format} corner must be white`);
  }
});

test('image resolution scales the raster and JPEG quality changes the encoding', async () => {
  const low = await formulaRasterImage(latex, 'png', { dpi: 72 });
  const high = await formulaRasterImage(latex, 'png', { dpi: 144 });
  const lowMeta = await sharp(low).metadata();
  const highMeta = await sharp(high).metadata();
  assert.equal(lowMeta.density, 72);
  assert.equal(highMeta.density, 144);
  assert.ok(highMeta.width! > lowMeta.width!);
  const lowQuality = await formulaRasterImage(latex, 'jpeg', {
    dpi: 300,
    jpegQuality: 10,
  });
  const highQuality = await formulaRasterImage(latex, 'jpeg', {
    dpi: 300,
    jpegQuality: 95,
  });
  assert.ok(highQuality.length > lowQuality.length);
});

test('TIFF uses LZW by default and can be saved uncompressed', async () => {
  const compressed = await formulaRasterImage(latex, 'tiff');
  const uncompressed = await formulaRasterImage(latex, 'tiff', { tiffLzw: false });
  assert.ok(compressed.length < uncompressed.length);
  assert.equal((await sharp(compressed).metadata()).format, 'tiff');
  assert.equal((await sharp(uncompressed).metadata()).format, 'tiff');
});

test('the clipboard image is an 8-bit greyscale DIB with the requested DPI', async () => {
  const { png, dib } = await formulaClipboardImage(latex, { dpi: 300 });
  const pngMeta = await sharp(png).metadata();
  assert.equal(pngMeta.format, 'png');
  assert.equal(pngMeta.space, 'b-w');
  assert.equal(pngMeta.channels, 1);
  assert.equal(pngMeta.density, 300);

  assert.equal(dib.readUInt32LE(0), 40);
  assert.equal(dib.readInt32LE(4), pngMeta.width);
  assert.equal(dib.readInt32LE(8), pngMeta.height);
  assert.equal(dib.readUInt16LE(12), 1);
  assert.equal(dib.readUInt16LE(14), 8);
  assert.equal(dib.readUInt32LE(16), 0);
  const stride = (pngMeta.width! + 3) & ~3;
  assert.equal(dib.readUInt32LE(20), stride * pngMeta.height!);
  assert.equal(dib.readInt32LE(24), 11811);
  assert.equal(dib.readInt32LE(28), 11811);
  assert.equal(dib.readUInt32LE(32), 256);
  assert.equal(dib.readUInt32LE(36), 256);
  assert.equal(dib.length, 40 + 1024 + stride * pngMeta.height!);
  assert.deepEqual([...dib.subarray(40, 44)], [0, 0, 0, 0]);
  assert.deepEqual([...dib.subarray(40 + 255 * 4, 40 + 256 * 4)], [255, 255, 255, 0]);

  const pixels = dib.subarray(40 + 1024);
  assert.ok(pixels[0] >= 250, 'bottom-left pixel must be white');
  assert.ok(
    pixels.some((value) => value < 50),
    'formula pixels must be present',
  );
});
