
import { GoogleGenAI, Type } from "@google/genai";
import { EvaluationData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInsightReport = async (evaluations: EvaluationData[], productName: string) => {
  const prompt = `
    请作为一名专业的市场研究专家，分析以下关于产品 "${productName}" 的试用评估数据。
    总结核心优势、不足之处以及目标消费者画像。
    
    原始评估数据：
    ${JSON.stringify(evaluations)}

    请提供一份全中文的 JSON 报告，包含以下字段：
    - summary: 一段简明扼要的执行摘要。
    - sentimentAnalysis: 整体情感倾向（正面/中立/负面）。
    - topFeedback: 包含 positive (前3个正面反馈点) 和 negative (前3个负面反馈点) 的对象。
    - consumerPersona: 对最理想目标客户的详细描述。
    - actionableInsights: 针对品牌方的 3 条具体行动建议。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            sentimentAnalysis: { type: Type.STRING },
            topFeedback: {
              type: Type.OBJECT,
              properties: {
                positive: { type: Type.ARRAY, items: { type: Type.STRING } },
                negative: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            consumerPersona: { type: Type.STRING },
            actionableInsights: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["summary", "sentimentAnalysis", "topFeedback", "consumerPersona", "actionableInsights"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API 错误:", error);
    return null;
  }
};
