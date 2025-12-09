import express from "express";
import multer from "multer";
import processController from "../controllers/processController.js";

const router = express.Router();

const upload = multer({ dest: "src/uploads/" });

router.post("/", upload.single("image"), processController.processImage);



export default router;
