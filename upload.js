import admin from "firebase-admin";
import { Buffer } from "buffer";

// Firebase 서비스 계정 키를 환경 변수에서 불러옴
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: "grade114-e7d54.appspot.com", // 네 프로젝트 버킷 이름
  });
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const { imageBase64, fileName } = JSON.parse(event.body);
    const buffer = Buffer.from(imageBase64, "base64");

    const bucket = admin.storage().bucket();
    const file = bucket.file(`user_photos/${Date.now()}_${fileName}`);
    await file.save(buffer, { contentType: "image/jpeg" });

    const [url] = await file.getSignedUrl({
      action: "read",
      expires: "03-01-2030",
    });

    return { statusCode: 200, body: JSON.stringify({ url }) };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: "Upload failed" };
  }
}
