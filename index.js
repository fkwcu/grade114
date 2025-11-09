import express from "express";
import cors from "cors";
import { initializeApp } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";
import { Buffer } from "buffer";

initializeApp();
const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: "10mb" }));

app.post("/upload", async (req, res) => {
  try {
    const { imageBase64, fileName } = req.body;
    const buffer = Buffer.from(imageBase64, "base64");
    const bucket = getStorage().bucket();
    const file = bucket.file(`user_photos/${Date.now()}_${fileName}`);
    await file.save(buffer, { contentType: "image/jpeg" });
    const [url] = await file.getSignedUrl({
      action: "read",
      expires: "03-01-2030",
    });
    res.status(200).send({ url });
  } catch (err) {
    console.error(err);
    res.status(500).send("upload error");
  }
});

app.listen(8080, () => console.log("Server running on port 8080"));
