
import { GoogleGenAI, Type } from "@google/genai";
import {type KeywordData, type SeoAuditResult, Tone, ContentType } from "../types";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to check API Key
const checkApiKey = () => {
  if (!apiKey) throw new Error("API Key is missing. Please set process.env.API_KEY.");
};

export const generateMarketingContent = async (
  topic: string,
  type: ContentType,
  tone: Tone,
  keywords: string
): Promise<string> => {
  checkApiKey();
  const prompt = `You are a world-class copywriter. Write a ${type} about "${topic}".
  Tone: ${tone}.
  Target Keywords to include: ${keywords}.
  
  Format the output with Markdown (headers, bold text, bullet points).
  Ensure it is SEO optimized.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Content Gen Error:", error);
    return "Error generating content. Please check your API key.";
  }
};

export const generateKeywordResearch = async (seedKeyword: string): Promise<KeywordData[]> => {
  checkApiKey();
  
  // Define schema for structured output
  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        keyword: { type: Type.STRING },
        searchVolume: { type: Type.INTEGER },
        difficulty: { type: Type.INTEGER, description: "0-100 scale" },
        cpc: { type: Type.NUMBER },
        competition: { type: Type.STRING, description: "Low, Medium, High" }
      },
      required: ["keyword", "searchVolume", "difficulty", "cpc", "competition"]
    }
  };

  const prompt = `Act as an SEO expert tool like Ahrefs or Semrush. 
  Generate a list of 10 related keywords for the seed term: "${seedKeyword}".
  Estimate realistic Search Volume, Difficulty (0-100), CPC (in USD), and Competition level based on current market trends.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });
    
    // Parse JSON
    if (response.text) {
        return JSON.parse(response.text) as KeywordData[];
    }
    return [];
  } catch (error) {
    console.error("Keyword Gen Error:", error);
    return [];
  }
};

export const performSeoAudit = async (urlOrContent: string): Promise<SeoAuditResult> => {
  checkApiKey();

  const schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.INTEGER, description: "Overall SEO score 0-100" },
      issues: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of critical SEO issues found" 
      },
      goodPoints: {
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of things done well"
      },
      metaDescription: { type: Type.STRING, description: "Extracted or suggested meta description" },
      titleTag: { type: Type.STRING, description: "Extracted or suggested title tag" }
    }
  };

  const prompt = `Analyze the following website content or snippet for SEO performance. 
  Identify technical issues, content gaps, and optimization opportunities.
  
  Content/URL Snippet:
  ${urlOrContent.substring(0, 2000)}... (truncated for context)
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SeoAuditResult;
    }
    throw new Error("Empty response");
  } catch (error) {
    console.error("Audit Error:", error);
    return {
      score: 0,
      issues: ["Failed to analyze content"],
      goodPoints: [],
      metaDescription: "",
      titleTag: ""
    };
  }
};

export const generateSocialIdeas = async (topic: string, platform: string): Promise<string[]> => {
    checkApiKey();
    const prompt = `Generate 5 engaging social media post captions for ${platform} about "${topic}".
    Include emojis and 3-5 relevant hashtags per post.
    Return the result as a JSON array of strings.`;

    const schema = {
        type: Type.ARRAY,
        items: { type: Type.STRING }
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema
            }
        });
        if (response.text) return JSON.parse(response.text);
        return [];
    } catch (e) {
      console.error(e);
        return ["Error generating ideas."];
    }
}

export const chatWithMentor = async (history: {role: string, parts: {text: string}[]} [], message: string) => {
    checkApiKey();
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history,
        config: {
            systemInstruction: "You are an expert Digital Marketing Mentor and SEO guru. Keep answers concise, actionable, and encouraging."
        }
    });
    
    const result = await chat.sendMessage({ message });
    return result.text;
}

// New Features

export const generateEmailSequence = async (product: string, audience: string, goal: string) => {
  checkApiKey();
  const prompt = `Create a 3-part email marketing sequence for ${product}.
  Target Audience: ${audience}.
  Campaign Goal: ${goal}.
  
  Return a JSON array of objects with 'subject' and 'body'.
  Make the bodies concise and persuasive. Use placeholders like [Name] where appropriate.`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        subject: { type: Type.STRING },
        body: { type: Type.STRING }
      },
      required: ['subject', 'body']
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    if(response.text) return JSON.parse(response.text);
    return [];
  } catch(e) {
    console.error(e);
    return [];
  }
};

export const generateAdCopy = async (platform: string, product: string, usp: string) => {
  checkApiKey();
  const prompt = `Write high-converting ad copy for ${platform} for product: ${product}.
  Unique Selling Point: ${usp}.
  
  Return JSON with:
  - headline (max 30 chars)
  - primaryText (max 125 chars)
  - description (optional, max 30 chars)
  - cta (e.g. Shop Now, Learn More)
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      headline: { type: Type.STRING },
      primaryText: { type: Type.STRING },
      description: { type: Type.STRING },
      cta: { type: Type.STRING }
    },
    required: ['headline', 'primaryText', 'cta']
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    if(response.text) return JSON.parse(response.text);
    return null;
  } catch(e) {
    console.error(e);
    return null;
  }
};

export const analyzeCompetitor = async (myOrg: string, competitorUrl: string) => {
  checkApiKey();
  const prompt = `Perform a SWOT analysis comparing ${myOrg} against competitor: ${competitorUrl}.
  
  Return JSON:
  {
    "strengths": ["list of 3 strengths"],
    "weaknesses": ["list of 3 weaknesses"],
    "opportunities": ["list of 3 opportunities"],
    "threats": ["list of 3 threats"]
  }`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
      weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
      opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
      threats: { type: Type.ARRAY, items: { type: Type.STRING } },
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    if(response.text) return JSON.parse(response.text);
    return null;
  } catch(e) {
    console.error(e);
    return null;
  }
};
