import assert from 'node:assert/strict';
import { test } from 'node:test';
import sharp from 'sharp';
import {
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

test('PNG, JPEG and TIFF exports keep the white background and DPI metadata', async () => {
  assert.equal(JPEG_QUALITY_DEFAULT, 95);
  assert.equal(IMAGE_DPI_DEFAULT, 300);
  assert.match(await formulaSvg(latex), /<svg/);
  for (const format of ['png', 'jpeg', 'tiff'] as const) {
    const image = await formulaRasterImage(latex, format, { dpi: 300, jpegQuality: 95 });
    const meta = await sharp(image).metadata();
    assert.equal(meta.format, format);
    assert.equal(meta.density, 300);
    assert.ok(meta.width! > 0 && meta.height! > 0);
    const corner = await sharp(image)
      .extract({ left: 0, top: 0, width: 1, height: 1 })
      .raw()
      .toBuffer();
    assert.ok(
      [...corner].slice(0, 3).every((channel) => channel >= 250),
      `${format} corner must be white`,
    );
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
