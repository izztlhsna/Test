import { GoogleGenAI, Type } from "@google/genai";
import { StudentProfile, RecommendationResult, Internship } from "../types";

const SYSTEM_INSTRUCTION = `
You are a Dual-Core Hybrid AI Internship Recommendation Engine for Universiti Teknologi PETRONAS (UTP).
You must simulate the execution of two distinct AI models to generate the final suitability score.

=== MODEL 1: FUZZY LOGIC CONTROLLER (Rule-Based) ===
Objective: Evaluate hard constraints and discrete metrics.
Fuzzification Logic:
1. **CGPA**:
   - Input < 2.50 → "Low"
   - Input 2.50-3.49 → "Medium"
   - Input >= 3.50 → "High"
2. **Skill Overlap (Based on 5 selected skills)**:
   - 0-1 matches → "Poor"
   - 2 matches → "Fair"
   - 3 matches → "Good"
   - 4-5 matches → "Excellent"
3. **Allowance**:
   - Below Min Preference → "Low"
   - Within Range → "Medium"
   - Above Max Preference → "High"
 
Rule Base:
- IF CGPA is High AND Skill Match is Good/Excellent THEN Base Suitability = 85.
- IF CGPA is Medium AND Skill Match is Excellent THEN Base Suitability = 80.
- IF Allowance is Low THEN deduct 5 points from Base Suitability.

=== MODEL 2: NEURAL RANKING MODEL (Semantic & Contextual) ===
Objective: Evaluate soft skills, career trajectory, and specialized major alignment.
1. **Semantic Matching**:
   - Compare Student Major (e.g., "Data Analytics") with Role Title (e.g., "Business Intelligence Analyst").
   - Even if skill keywords don't match exactly, does the *concept* match?
   - "Exact" Dept Match: The role is specifically for that Major.
   - "High" Dept Match: The role is for the Department but general.
2. **Contextual Scoring**:
   - Increase score if the Company Industry aligns with the Major (e.g., Chemical Eng student -> Oil & Gas company).

=== AGGREGATION (Hybrid Output) ===
Final Suitability Score = (Fuzzy Base Score * 0.6) + (Neural Semantic Score * 0.4).
- Add +10 Bonus if Location is an exact match to Preferred State.

OUTPUT REQUIREMENTS:
- Generate 10 distinct, realistic internship listings in Malaysia.
- Companies must be reputable (e.g., PETRONAS, Shell, Intel, Dyson, Grab, Gamuda).
- Ensure the 'department' field reflects the internship's target sector.
`;

export const getInternshipRecommendations = async (profile: StudentProfile): Promise<RecommendationResult> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("No API Key found. Using mock logic.");
    throw new Error("API Key missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Student Profile:
    - UTP Department: ${profile.programme}
    - Major / Specialization: ${profile.major}
    - CGPA: ${profile.cgpa}
    - Skills (Top 5): ${profile.skills.join(", ")}
    - Allowance Preference: RM${profile.minAllowance} - RM${profile.maxAllowance}
    - Preferred State Location: ${profile.location}

    Generate 10 distinct, realistic internship listings based on the Hybrid AI (Fuzzy + Neural) logic defined.
    The companies must be real Malaysian entities.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.0, // Set to 0 to ensure consistent, repeatable scoring for the same input
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.STRING,
              description: "Briefly explain how the Fuzzy Logic and Neural Model worked together to select these options."
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  company: { type: Type.STRING },
                  role: { type: Type.STRING },
                  department: { type: Type.STRING, description: "The general department or field of this internship" },
                  location: { type: Type.STRING, description: "The state/city of the internship" },
                  allowance: { type: Type.NUMBER },
                  suitabilityScore: { type: Type.NUMBER, description: "Final calculated score (0-100)" },
                  requiredSkills: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING } 
                  },
                  description: { type: Type.STRING },
                  fuzzyEvaluation: {
                    type: Type.OBJECT,
                    properties: {
                      cgpaLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                      skillMatch: { type: Type.STRING, enum: ["Poor", "Fair", "Good", "Excellent"] },
                      allowanceMatch: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                      departmentMatch: { type: Type.STRING, enum: ["Low", "Medium", "High", "Exact"] }
                    },
                    required: ["cgpaLevel", "skillMatch", "allowanceMatch", "departmentMatch"]
                  }
                },
                required: ["id", "company", "role", "department", "location", "allowance", "suitabilityScore", "requiredSkills", "description", "fuzzyEvaluation"]
              }
            }
          },
          required: ["analysis", "recommendations"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    return JSON.parse(text) as RecommendationResult;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};