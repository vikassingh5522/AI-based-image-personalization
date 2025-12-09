import Replicate from "replicate";
import fs from "fs";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const stylizeFace = async (imagePath) => {
  const base64Image = fs.readFileSync(imagePath, { encoding: "base64" });
  const dataUrl = `data:image/jpeg;base64,${base64Image}`;

  const output = await replicate.run(
    "tencentarc/instantid",
    {
      input: {
        image: dataUrl,
        prompt: "cute baby pixar illustration",
      }
    }
  );

  // Replicate returns an array → output[0] = image URL
  return output[0];
};

export default { stylizeFace };
