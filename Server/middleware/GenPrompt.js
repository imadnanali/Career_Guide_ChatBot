/* eslint-disable no-undef */
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Choose the model
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
// or "gemini-1.5-flash" / "gemini-pro" — depending on your key access

export const getResponse = async (prompt) => {
    try {
        // Generate content
        const result = await model.generateContent(prompt);

        // Extract text response safely
        const response = await result.response;
        const text = response.text();

        return text || "Sorry, I couldn’t find an answer.";
    } catch (error) {
        console.error("❌ Error calling Gemini API:", error.message);
        return "Error fetching response from Gemini API.";
    }
};
