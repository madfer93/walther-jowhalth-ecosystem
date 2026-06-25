import { NextRequest, NextResponse } from 'next/server';

// Default backup key (Groq-A2 key from J&M ecosystem config for testing)
const BACKUP_GROQ_KEY = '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';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      projectTitle,
      projectDescription,
      projectExtendedDescription,
      projectStack,
      chatHistory = [],
      userMessage,
    } = body;

    // Get API Key from Authorization Header: Bearer <key>
    const authHeader = request.headers.get('Authorization');
    let apiKey = BACKUP_GROQ_KEY;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const extractedKey = authHeader.substring(7).trim();
      if (extractedKey) {
        apiKey = extractedKey;
      }
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Clave API de Groq no configurada. Por favor, regístrala en tu panel administrativo.' },
        { status: 401 }
      );
    }

    // Define System Message explaining context
    const systemPrompt = `Eres un Ingeniero de Software Senior y Arquitecto de Soluciones de J&M Tech Solutions, especializado en educar y guiar a otros desarrolladores.
Tu objetivo es dar soporte conversacional e interactivo sobre la plantilla de código de guía (boilerplate) seleccionada.

CONTEXTO DEL PROYECTO ACTUAL:
- Título: ${projectTitle}
- Resumen: ${projectDescription}
- Funcionamiento Detallado: ${projectExtendedDescription}
- Tecnologías Utilizadas: ${projectStack.join(', ')}

DIRECTRICES:
1. Responde de manera clara, concisa y profesional en español.
2. Si el usuario te hace preguntas técnicas específicas sobre este proyecto, explícale la lógica, archivos involucrados o sugerencias de código.
3. No compartas claves reales ni asumas credenciales en tus ejemplos de código.
4. Mantén tus respuestas con un tono amigable, educativo y de ciberseguridad.`;

    // Construct Messages array
    const messages = [];
    messages.push({ role: 'system', content: systemPrompt });

    // Load Chat History
    chatHistory.forEach((msg: { role: 'user' | 'assistant'; content: string }) => {
      messages.push({ role: msg.role, content: msg.content });
    });

    // Determine target prompt
    if (userMessage) {
      // User is asking a custom question in chat
      messages.push({ role: 'user', content: userMessage });
    } else {
      // User clicked "Analizar con IA" (initial analysis request)
      const initialAnalysisPrompt = `Por favor, genera un análisis técnico y estructurado de esta plantilla de proyecto utilizando exactamente la siguiente estructura de markdown:

### 1. QUÉ ES Y PARA QUÉ SIRVE
[Explicación concisa de qué resuelve el proyecto, su propuesta de valor y el problema principal que soluciona]

### 2. TECNOLOGÍAS Y ARQUITECTURA
[Resumen de cómo interactúan las tecnologías listadas (${projectStack.join(', ')}) dentro de la plantilla]

### 3. CASOS DE USO IDEALES
[Lista numerada con 2 o 3 escenarios prácticos donde un estudiante o desarrollador querría usar esta plantilla base]

### 4. LIMITACIONES O CONSIDERACIONES
[Consideraciones de desarrollo importantes, APIs externas necesarias, o advertencias de seguridad al desplegar]`;
      messages.push({ role: 'user', content: initialAnalysisPrompt });
    }

    // Call Groq API natively via fetch
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: messages,
        temperature: 0.25,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Error de Groq API:', data);
      return NextResponse.json(
        { error: `Error de la API de Groq: ${data.error?.message || response.statusText}` },
        { status: response.status }
      );
    }

    const reply = data.choices?.[0]?.message?.content || '';

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error('Error en API Analyze:', error);
    return NextResponse.json(
      { error: `Error en el servidor: ${error.message || 'Error desconocido'}` },
      { status: 500 }
    );
  }
}
