
import { GoogleGenAI, Type } from "@google/genai";
import { AuditResult } from './types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const auditPrompt = (intent: string, contractCode: string) => `
You are an expert smart contract security auditor with deep knowledge of Solidity and blockchain vulnerabilities. Your task is to analyze a smart contract, identify issues, and provide a corrected version.

**User's Intent:**
${intent}

**Smart Contract Code:**
\`\`\`
${contractCode}
\`\`\`

**Instructions:**
1.  **Analyze:** Carefully review the provided smart contract code against the user's stated intent.
2.  **Identify Issues:** Look for a wide range of issues, including but not limited to:
    *   Security vulnerabilities (e.g., reentrancy, integer overflow/underflow, access control issues, unchecked external calls, timestamp dependence, denial of service).
    *   Syntax errors and compilation issues.
    *   Gas optimization opportunities.
    *   Deviations from best practices (e.g., style guides, naming conventions).
    *   Logic errors where the code does not match the user's intent.
3.  **Generate Audit Report:** Create a comprehensive report in markdown format. For each issue found, describe:
    *   The vulnerability/issue type.
    *   The severity (Critical, High, Medium, Low, or Informational).
    *   A clear description of the problem and its potential impact.
    *   The specific lines of code that are affected.
    *   A recommendation on how to fix it.
    If no issues are found, state that the contract appears secure based on your analysis.
4.  **Generate Audited Code:** Provide a complete, corrected version of the smart contract that addresses all the identified issues. The code should be secure, efficient, and align with the user's intent. Add comments to the code where changes have been made.
5.  **Format Output:** Return your response as a single JSON object.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    report: {
      type: Type.STRING,
      description: "A comprehensive audit report in markdown format.",
    },
    auditedCode: {
      type: Type.STRING,
      description: "The complete, corrected, and audited smart contract code.",
    },
  },
  required: ["report", "auditedCode"],
};

export const auditContract = async (contractCode: string, intent: string): Promise<AuditResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: auditPrompt(intent, contractCode),
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const result: AuditResult = JSON.parse(jsonText);
    return result;

  } catch (error) {
    console.error("Error auditing contract:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get audit from Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred during the audit.");
  }
};
