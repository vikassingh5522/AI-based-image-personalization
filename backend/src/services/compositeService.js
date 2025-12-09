import sharp from "sharp";
import axios from "axios";

const composite = async (stylizedImageUrl, templatePath) => {
  const faceBuffer = await downloadImage(stylizedImageUrl);

  const template = sharp(templatePath);

  const final = await template
    .composite([
      {
        input: faceBuffer,
        top: 180,
        left: 220
      }
    ])
    .png()
    .toBuffer();

  return `data:image/png;base64,${final.toString("base64")}`;
};

async function downloadImage(url) {
  const res = await axios.get(url, { responseType: "arraybuffer" });
  return Buffer.from(res.data, "binary");
}

export default { composite };
