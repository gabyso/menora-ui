import { readFile } from 'node:fs/promises';

const source = JSON.parse(
  await readFile(new URL('../src/tokens.tokens.json', import.meta.url), 'utf8'),
);

const getValue = (path) => {
  const token = path.split('.').reduce((node, key) => node?.[key], source);
  if (!token || typeof token !== 'object' || !('$value' in token)) {
    throw new Error(`Missing token: ${path}`);
  }

  const value = token.$value;
  if (typeof value === 'string' && /^\{.+\}$/.test(value)) {
    return getValue(value.slice(1, -1));
  }

  return value;
};

const luminance = (hex) => {
  const channels = hex
    .slice(1)
    .match(/.{2}/g)
    ?.map((channel) => Number.parseInt(channel, 16) / 255)
    .map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));

  if (!channels || channels.length !== 3) throw new Error(`Invalid color: ${hex}`);
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};

const contrast = (foreground, background) => {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
};

for (const [foregroundPath, backgroundPath] of [
  ['color.text.primary', 'color.surface.default'],
  ['color.action.onPrimary', 'color.action.primary'],
  ['color.action.onDanger', 'color.action.danger'],
]) {
  const ratio = contrast(getValue(foregroundPath), getValue(backgroundPath));
  if (ratio < 4.5) {
    throw new Error(`${foregroundPath} on ${backgroundPath} has contrast ${ratio.toFixed(2)}:1`);
  }
}

console.log('Token references and required contrast pairs are valid.');
