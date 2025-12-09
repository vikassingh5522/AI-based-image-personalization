import fs from "fs";

export const cleanupFile = (path) => {
  try {
    if (fs.existsSync(path)) fs.unlinkSync(path);
  } catch (err) {
    console.log("File cleanup failed:", err);
  }
};
