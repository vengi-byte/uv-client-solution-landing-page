import sharp from 'sharp'
import path from 'path'

const srcPath = 'C:\\Users\\isidr\\OneDrive\\Desktop\\Saas Landing Page\\Assets\\logo.png'
const outDir = 'C:\\Users\\isidr\\OneDrive\\Desktop\\Saas Landing Page'

const lowThreshold = 205
const highThreshold = 248

const image = sharp(srcPath).ensureAlpha()
const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info

for (let i = 0; i < data.length; i += channels) {
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]
  const minc = Math.min(r, g, b)

  let alpha
  if (minc >= highThreshold) {
    alpha = 0
  } else if (minc <= lowThreshold) {
    alpha = 255
  } else {
    const t = (highThreshold - minc) / (highThreshold - lowThreshold)
    alpha = Math.round(255 * t)
  }
  data[i + 3] = alpha
}

const cutout = sharp(data, { raw: { width, height, channels } })

await cutout
  .clone()
  .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(outDir, 'src', 'assets', 'logo.png'))

await cutout
  .clone()
  .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(outDir, 'public', 'favicon.png'))

console.log('Done. Wrote src/assets/logo.png and public/favicon.png with transparent background.')
