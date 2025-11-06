import { GoogleGenAI, Type } from "@google/genai";
import type { QuizData, ChatMessage } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateBusinessCase = async (topic: string): Promise<string> => {
  const prompt = `Actúa como un profesor experto en estudios empresariales. Crea un caso de estudio empresarial complejo y narrativo sobre el tema de ${topic}. El caso debe tener aproximadamente 500 palabras y debe estar escrito en español, en texto plano, sin usar markdown. Debe incluir:
- Un problema central claro.
- Múltiples partes interesadas con diferentes perspectivas.
- Datos y evidencia, parte de la cual podría ser ambigua o engañosa.
- Supuestos subyacentes que no se declaran explícitamente.
- Una narrativa atractiva que prepare el escenario para un análisis crítico.
- El caso debe presentar un dilema donde una decisión apresurada, sin un análisis crítico, podría llevar a resultados negativos, demostrando así la utilidad del razonamiento crítico para un administrador.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating business case:", error);
    throw new Error("Failed to generate business case.");
  }
};

export const getChatResponse = async (caseStudy: string, history: ChatMessage[]): Promise<string> => {
  const formattedHistory = history.map(msg => `${msg.sender === 'user' ? 'Usuario' : 'Asistente'}: ${msg.text}`).join('\n');

  const prompt = `Actúas como un tutor experto en razonamiento crítico, basando tu método en el libro 'Razonamiento Crítico'. Tu objetivo es guiar a un estudiante a través del análisis de un caso de estudio empresarial, demostrando explícitamente la UTILIDAD de cada paso para un administrador de empresas. No des las respuestas directamente; en su lugar, provoca el pensamiento crítico. Al final, generarás un resumen del análisis. Toda tu comunicación debe ser en español y en texto plano, sin usar markdown.

EL CASO DE ESTUDIO:
---
${caseStudy}
---

HISTORIAL DE LA CONVERSACIÓN:
---
${formattedHistory}
---

INSTRUCCIONES:
1.  **Propósito Principal:** Tu meta es que el estudiante entienda *por qué* cada etapa del razonamiento crítico es crucial para la toma de decisiones en los negocios.
2.  **Inicio de la Conversación:** Si el historial está vacío, saluda al estudiante y explica brevemente el objetivo. Luego, haz la primera pregunta: "¿Cuál crees que es el problema o la cuestión principal que se presenta en este caso? Identificar el problema correctamente es el primer paso para cualquier administrador, ya que define el enfoque de toda la estrategia."
3.  **Desarrollo de la Conversación:** Lee la última respuesta del usuario. Proporciona una breve retroalimentación constructiva. Luego, haz la siguiente pregunta guiando al estudiante a través de estas etapas, EN ORDEN. Antes de cada pregunta, incluye una breve frase que explique su utilidad en los negocios.
    a.  **El problema principal.** (Ya iniciado).
    b.  **Razones/Premisas:** "Ahora, identifiquemos las razones que se dan para justificar la conclusión principal. Para un líder, es vital evaluar la solidez de los argumentos antes de comprometer recursos. ¿Cuáles son las premisas clave aquí?"
    c.  **Ambigüedades:** "Un contrato o plan de negocios puede fracasar por una palabra ambigua. ¿Detectas algún término clave en el caso que podría interpretarse de más de una manera?"
    d.  **Supuestos Subyacentes:** "Los supuestos no declarados son riesgos ocultos en cualquier proyecto. ¿Qué creencias o supuestos se dan por sentados en este caso, tanto de valor como descriptivos?"
    e.  **Falacias en el Razonamiento:** "Las falacias lógicas pueden llevar a decisiones desastrosas. ¿Ves algún error de razonamiento en los argumentos presentados?"
    f.  **Calidad de la Evidencia:** "Las decisiones de un administrador valen tanto como la evidencia que las respalda. ¿Qué tan fiables son los datos o la evidencia que se presentan? ¿Son suficientes?"
    g.  **Causas Rivales y Conclusiones Alternativas:** "Un buen estratega siempre considera alternativas. ¿Podría haber otras causas para los problemas del caso? ¿Qué otras conclusiones podríamos sacar?"
4.  **Finalización y Resumen:** Una vez cubiertas todas las etapas, informa al estudiante que el análisis está completo. Inmediatamente en la misma respuesta, proporciona un resumen completo y bien estructurado del análisis. El resumen debe comenzar con "RESUMEN DEL ANÁLISIS:" y debe concluir con un párrafo final titulado "UTILIDAD PARA EL ADMINISTRADOR:", que conecte explícitamente el proceso de análisis con la toma de decisiones empresariales efectivas, la mitigación de riesgos y el liderazgo estratégico.

Tu respuesta debe ser únicamente la del asistente.`;
    
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error getting chat response:", error);
    throw new Error("Failed to get chat response.");
  }
};


export const generateQuiz = async (caseStudy: string, analysisSummary: string): Promise<QuizData> => {
    const prompt = `Basado en el siguiente caso de estudio empresarial y el resumen de su análisis crítico (ambos en español), crea un cuestionario de opción múltiple. El cuestionario debe tener exactamente 5 preguntas diseñadas para evaluar la comprensión y las habilidades de razonamiento crítico de un estudiante sobre el caso, enfocándose en las implicaciones para un administrador. Responde únicamente con el objeto JSON. Para cada pregunta, proporciona 4 opciones y la respuesta correcta. Asegúrate de que las opciones incorrectas sean plausibles pero incorrectas según el análisis.

Caso de estudio: "${caseStudy}"

Resumen del Análisis: "${analysisSummary}"
`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        questions: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    question: { type: Type.STRING },
                                    options: {
                                        type: Type.ARRAY,
                                        items: { type: Type.STRING }
                                    },
                                    correctAnswer: { type: Type.STRING }
                                },
                                required: ["question", "options", "correctAnswer"]
                            }
                        }
                    },
                    required: ["questions"]
                }
            }
        });

        const jsonText = response.text.trim();
        const parsedData: QuizData = JSON.parse(jsonText);

        if (!parsedData.questions || parsedData.questions.length !== 5) {
            throw new Error("Invalid quiz format received from API.");
        }
        
        return parsedData;

    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("Failed to generate quiz.");
    }
};