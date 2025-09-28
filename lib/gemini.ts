import { GoogleGenerativeAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function summarizeMeeting(eventData: any): Promise<string> {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        
        const prompt = `Please generate a concise and professional summary of this meeting:

Title: ${eventData.title}
Duration: ${eventData.durationMinutes} minutes
Attendees: ${eventData.attendees?.map((a: any) => a.email).join(', ') || 'No attendees listed'}
Description: ${eventData.description || 'No description provided'}

Please provide:
1. A brief overview of what this meeting was likely about
2. Key points that would have been discussed
3. Any action items or follow-ups that might be relevant

Keep the summary professional and under 200 words.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text() || "Unable to generate summary";
    } catch (error) {
        console.error('Error generating meeting summary:', error);
        throw new Error('Failed to generate meeting summary');
    }
}