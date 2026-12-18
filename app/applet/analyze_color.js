import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import urllib from 'url';
import http from 'http';
import https from 'https';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Function to download image and convert to base64
async function getBase64Image(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    client.get(url, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const buffer = Buffer.concat(chunks);
        resolve({
          inlineData: {
            data: buffer.toString('base64'),
            mimeType: res.headers['content-type'] || 'image/jpeg'
          }
        });
      });
      res.on('error', reject);
    });
  });
}

async function run() {
  try {
    const imageUrl = "https://lh3.googleusercontent.com/d/1PCAefzKHwB1ULlcm7D1LvovpYNUlhYSS";
    console.log("Downloading image...");
    const imagePart = await getBase64Image(imageUrl);
    
    console.log("Analyzing with Gemini...");
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        imagePart,
        "Analyze this image and identify the exact hex color code of the background of this portrait photograph. Do not look at the clothing or skin. Only look at the solid background. Provide only the 6-character hex code starting with #, such as #9B4E13."
      ]
    });
    
    console.log("RESULT:", response.text.trim());
  } catch (error) {
    console.error("Error:", error);
  }
}

run();
