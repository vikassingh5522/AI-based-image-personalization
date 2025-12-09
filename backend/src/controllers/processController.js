import aiService from "../services/aiService.js";
import compositeService from "../services/compositeService.js";
import { cleanupFile } from "../utils/fileCleanup.js";

const processImage = async (req, res) => {
  try {
    const inputImage = req.file.path;

    const stylizedImageUrl = await aiService.stylizeFace(inputImage);

    const finalImage = await compositeService.composite(
      stylizedImageUrl,
      "./src/templates/template1.png"
    );

    cleanupFile(inputImage);

    res.status(200).json({
      success: true,
      image: finalImage,
    });

  } catch (error) {
    console.error("❌ ERROR:", error);
    res.status(500).json({ success: false, message: "Processing failed" });
  }
};

export default { processImage };
