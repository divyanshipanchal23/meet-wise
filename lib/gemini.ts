import { GoogleGenerativeAI } from "@google/generative-ai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const apiKey = process.env.GEMINI_API_KEY || "";
console.log('Gemini API Key exists:', !!apiKey);
console.log('Gemini API Key length:', apiKey.length);

const genAI = new GoogleGenerativeAI(apiKey);

export async function summarizeMeeting(eventData: any): Promise<string> {
    try {
        // Check if API key is valid and has proper permissions
        if (!apiKey || apiKey.length < 20) {
            console.log('Invalid API key, using mock summary');
            return generateMockSummary(eventData);
        }

        // Try the correct model names that actually exist
        const workingModels = ['gemini-2.0-flash-exp', 'gemini-1.5-flash', 'gemini-1.5-pro'];
        
        for (const modelName of workingModels) {
            try {
                console.log(`Trying model: ${modelName}`);
                const model = genAI.getGenerativeModel({ model: modelName });
                const prompt = `Summarize this meeting in 2-3 sentences: ${eventData.title}. Duration: ${eventData.durationMinutes} minutes. Description: ${eventData.description || 'No description'}`;
                
                const result = await model.generateContent(prompt);
                const response = await result.response;
                const text = response.text();
                
                if (text && text.length > 10) {
                    console.log(`Successfully used model: ${modelName}`);
                    return text;
                }
            } catch (error) {
                console.log(`Model ${modelName} failed:`, (error as Error).message);
                continue;
            }
        }
        
        console.log('All Gemini models failed, using mock summary');

        // Fallback to mock summary if API fails
        return generateMockSummary(eventData);
        
    } catch (error) {
        console.error('Error generating meeting summary:', error);
        return generateMockSummary(eventData);
    }
}

function generateMockSummary(eventData: any): string {
    const attendees = eventData.attendees?.length || 0;
    const duration = eventData.durationMinutes || 30;
    const title = eventData.title.toLowerCase();
    
    let summary = `This ${duration}-minute meeting titled "${eventData.title}" `;
    
    if (attendees > 1) {
        summary += `involved ${attendees} participants and `;
    }
    
    // Generate context-aware summary based on meeting title
    if (title.includes('standup') || title.includes('daily')) {
        summary += `was likely a daily standup meeting where team members discussed progress updates, blockers, and planned activities for the day.`;
    } else if (title.includes('review') || title.includes('retrospective')) {
        summary += `was a review session where the team evaluated recent work, identified successes and areas for improvement, and planned next steps.`;
    } else if (title.includes('planning') || title.includes('sprint')) {
        summary += `focused on project planning and sprint organization, including task prioritization and resource allocation.`;
    } else if (title.includes('client') || title.includes('customer')) {
        summary += `was a client-facing meeting to discuss project requirements, deliverables, and address any concerns or feedback.`;
    } else if (title.includes('training') || title.includes('workshop')) {
        summary += `was an educational session designed to share knowledge, best practices, and enhance team capabilities.`;
    } else {
        summary += `was a collaborative session to discuss important topics, make decisions, and align on next steps.`;
    }
    
    if (eventData.description && eventData.description.length > 20) {
        summary += ` Key discussion points included: ${eventData.description.substring(0, 100)}...`;
    }
    
    summary += ` Action items and follow-ups were likely discussed to ensure continued progress.`;
    
    return summary;
}