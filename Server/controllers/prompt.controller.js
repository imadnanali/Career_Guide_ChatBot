import { getResponse } from "../middleware/GenPrompt.js";
import Prompt from "../models/child.model.js";



export const generateResponse = async (req, res) => {
    const { prompt } = req.body;
    const userId = req.user?.id; // Assuming user ID is available in req.user

    if (!prompt) {
        return res.status(400).json({ success: false, message: "Prompt is required" });
    }
    try {
        const allowedKeywords = ["career", "stream", "future", "job", "class 10", "subject", "study"];
        const lowerPrompt = prompt.toLowerCase();

        // Using regex to detect full word matches
        const isCareerQuery = allowedKeywords.some((word) => new RegExp(`\\b${word}\\b`).test(lowerPrompt));

        if (!isCareerQuery) {
            return res.status(200).json({
                success: false,
                message:
                    "Hey, I can only answer career-related questions — try asking about your stream, career options, or future after Class 10.",
            });
        }
        console.log("why:", isCareerQuery);

        const apiResponse = await getResponse(prompt);

        if (!userId) {
            return res.status(200).json({ success: true, data: apiResponse });
        }
        // Save the prompt and response to the database
        const newPrompt = new Prompt({
            prompt: prompt,
            ApiAns: apiResponse,
            userId: userId,
        });
        console.log(newPrompt);
        console.log("apiresponse");


        await newPrompt.save();

        res.status(200).json({ success: true, data: apiResponse });
    } catch (error) {
        console.error("Error generating response:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getUserPrompts = async (req, res) => {
    const userId = req.user.id; // Assuming user ID is available in req.user

    try {
        const prompts = await Prompt.find({ userId: userId }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: prompts });
    } catch (error) {
        console.error("Error fetching user prompts:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};