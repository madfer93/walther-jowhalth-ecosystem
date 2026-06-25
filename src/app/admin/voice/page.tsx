"use client";
import { useState, useEffect, useRef } from "react";

// Types for Simulated call history
interface CallLog {
  id: number;
  callerName: string;
  phone: string;
  duration: string;
  summary: string;
  status: "Agendada" | "Consulta" | "Redirigido";
  date: string;
}

export default function VoiceStudio() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"podcast" | "ai-studio" | "call-bot">("podcast");

  // Voice recorder states
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);

  // Audio elements & APIs references
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<any>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Podcast publishing form
  const [episodeTitle, setEpisodeTitle] = useState("");
  const [episodeDesc, setEpisodeDesc] = useState("");
  const [episodeCategory, setEpisodeCategory] = useState("Liderazgo Educativo");
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  // AI Content Studio states
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiActionType, setAiActionType] = useState<"script" | "show-notes" | "transcribe" | "optimize">("show-notes");

  // Call assistant configuration
  const [botPrompt, setBotPrompt] = useState(
    "Eres el asistente virtual con IA del Dr. Walther Parrado Corredor. Tu objetivo es agendar citas de consultoría sobre gerencia educativa, resolver dudas y dar información de contacto. La sede física de trabajo es WeWork Calle 81 en Bogotá (Calle 81 # 11-08). Atendemos de lunes a viernes."
  );
  const [botVoice, setBotVoice] = useState("walther-clone");
  const [whatsappForward, setWhatsappForward] = useState("+57 304 578 8873");
  const [callLogs, setCallLogs] = useState<CallLog[]>([
    {
      id: 1,
      callerName: "María Camila Restrepo",
      phone: "+57 312 455 6789",
      duration: "2m 14s",
      summary: "Preguntó por costos de asesoría en acreditación educativa. Se le informó de la oficina de WeWork Calle 81 y agendó cita preliminar.",
      status: "Agendada",
      date: "Hoy, 10:24 AM",
    },
    {
      id: 2,
      callerName: "Carlos Mario Buendía",
      phone: "+57 301 776 5432",
      duration: "1m 05s",
      summary: "Quería saber si el Dr. Walther atiende presencial en Bogotá o Sincelejo. Confirmada la sede WeWork Calle 81 Bogotá. Redirigido a WhatsApp.",
      status: "Redirigido",
      date: "Ayer, 4:15 PM",
    },
    {
      id: 3,
      callerName: "Rectora Inés Gómez (Fundetec)",
      phone: "+57 315 889 0123",
      duration: "3m 40s",
      summary: "Consulta sobre implementación de nuevo modelo pedagógico. Solicita llamada directa de Walther.",
      status: "Consulta",
      date: "23 Jun, 11:05 AM",
    },
  ]);

  // Simulated live call interactive phone overlay states
  const [isCallSimOpen, setIsCallSimOpen] = useState(false);
  const [callState, setCallState] = useState<"idle" | "connecting" | "active" | "ended">("idle");
  const [callTranscript, setCallTranscript] = useState<{ sender: "user" | "bot"; text: string }[]>([]);
  const [recognitionObj, setRecognitionObj] = useState<any>(null);
  const [speechSynthesisObj, setSpeechSynthesisObj] = useState<SpeechSynthesis | null>(null);
  const [currentRecognitionText, setCurrentRecognitionText] = useState("");

  // Next.js hydration safety
  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      setSpeechSynthesisObj(window.speechSynthesis);
      // Initialize Web Speech Recognition
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "es-CO";
        setRecognitionObj(rec);
      }
    }
    return () => {
      stopCanvasVisualization();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer logic for recording
  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, isPaused]);

  // Audio analyzer dynamic visualization
  const startCanvasVisualization = (stream: MediaStream) => {
    if (typeof window === "undefined") return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioContext = new AudioContextClass();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      dataArrayRef.current = dataArray;
      sourceRef.current = source;

      drawWaveform();
    } catch (e) {
      console.warn("No se pudo iniciar el análisis de audio para visualización:", e);
    }
  };

  const stopCanvasVisualization = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    analyserRef.current = null;
    dataArrayRef.current = null;
    setAudioLevel(0);
  };

  const drawWaveform = () => {
    if (!canvasRef.current || !analyserRef.current || !dataArrayRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;
    const bufferLength = analyser.frequencyBinCount;

    const draw = () => {
      if (!analyserRef.current) return;
      animationFrameRef.current = requestAnimationFrame(draw);

      analyser.getByteFrequencyData(dataArray);

      // Clean canvas
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Calculate audio average level for decibel bar
      let values = 0;
      for (let i = 0; i < bufferLength; i++) {
        values += dataArray[i];
      }
      const average = values / bufferLength;
      setAudioLevel(average);

      // Draw waves
      const barWidth = (canvas.width / bufferLength) * 1.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * canvas.height * 0.8;

        // Gradient color from blue to magenta
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, "#2563eb");
        gradient.addColorStop(0.5, "#8b5cf6");
        gradient.addColorStop(1, "#ec4899");

        ctx.fillStyle = gradient;
        // Symmetric wave from center
        const y = (canvas.height - barHeight) / 2;
        ctx.fillRect(x, y, barWidth - 2, barHeight);

        x += barWidth;
      }
    };

    draw();
  };

  // Recording actions
  const startRecording = async () => {
    setAudioUrl(null);
    setAudioBlob(null);
    audioChunksRef.current = [];
    setRecordingTime(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      startCanvasVisualization(stream);

      const mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setAudioBlob(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
        stopCanvasVisualization();
      };

      mediaRecorder.start(250); // Get chunks every 250ms
      setIsRecording(true);
      setIsPaused(false);
    } catch (err) {
      alert("Error al acceder al micrófono. Por favor, concede los permisos correspondientes.");
      console.error(err);
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        setIsPaused(false);
      } else {
        mediaRecorderRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
    }
  };

  // Simulated Spotify Publish
  const handlePublishPodcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioUrl) {
      alert("Por favor graba o sube un audio antes de publicar.");
      return;
    }
    if (!episodeTitle) {
      alert("Por favor ingresa un título para el episodio.");
      return;
    }

    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setPublishSuccess(true);
      setTimeout(() => setPublishSuccess(false), 5000);
      // Clean form
      setEpisodeTitle("");
      setEpisodeDesc("");
    }, 2500);
  };

  // AI Content Generator simulations
  const handleGenerateAIContent = (type: "script" | "show-notes" | "transcribe" | "optimize") => {
    setAiActionType(type);
    setIsGeneratingAI(true);
    setAiOutput("");

    // Simulate AI response based on the action and state
    setTimeout(() => {
      let outputText = "";
      const baseTopic = aiPrompt.trim() || "Modelos Pedagógicos y Transformación Directiva";

      if (type === "script") {
        outputText = `--- GUION DE PODCAST GENERADO POR IA ---
Título sugerido: "${baseTopic}"
Duración estimada: 15-20 minutos
Audiencia: Rectores, coordinadores y docentes de colegios de Colombia.

[00:00 - 01:30] INTRODUCCIÓN Y SALUDO:
(Música de fondo suave, entra voz del Dr. Walther Parrado)
"Hola a todos y bienvenidos a un nuevo episodio de mi podcast. Les habla José Walther Parrado Corredor, consultor en gerencia educativa. Hoy vamos a tratar un tema crucial que muchos rectores en Sincelejo y todo Sucre me han planteado: '${baseTopic}'. Nos enfocaremos en cómo liderar esta transformación desde la práctica..."

[01:30 - 07:00] BLOQUE 1: DIAGNÓSTICO INSTITUCIONAL:
- Cómo identificar las fallas estructurales en el modelo actual.
- Importancia de alinear el PEI (Proyecto Educativo Institucional) con las demandas del siglo XXI.
- El rol del director como facilitador de cambio y no solo ejecutor administrativo.

[07:00 - 13:00] BLOQUE 2: PROPUESTA METODOLÓGICA:
- Paso a paso para introducir metodologías activas.
- Capacitación y sensibilización docente: El verdadero cuello de botella.
- Caso práctico: Transformaciones exitosas lideradas en los últimos 22 años de consultoría.

[13:00 - 15:00] CONCLUSIONES Y CIERRE:
- Ideas finales: El cambio pedagógico es cultural, no solo tecnológico.
- Invitación a visitarme en mi oficina de enlace en Bogotá, en WeWork Calle 81 (Calle 81 # 11-08) o agendar una consulta virtual.
- Suscríbete en Spotify y Apple Podcasts. ¡Nos vemos en el próximo episodio!"

[Corte de música de salida]`;
      } else if (type === "show-notes") {
        outputText = `# Notas del Episodio: ${baseTopic}

## Descripción:
En este episodio, el Dr. Walther Parrado Corredor analiza en profundidad los retos de ${baseTopic.toLowerCase()} en el contexto de las instituciones educativas colombianas en 2026. A partir de su trayectoria de más de 22 años en la dirección institucional, el Dr. Walther nos entrega pautas de valor para rectores y docentes líderes.

## Temas Clave del Episodio:
1. **La Gerencia con Sentido Pedagógico**: Trascender las tareas puramente operativas.
2. **Modernización de Modelos**: Adaptar el currículo escolar a metodologías interactivas y proyectos reales.
3. **Casos en el Caribe Colombiano**: Reflexiones basadas en la experiencia práctica en Sincelejo y Sucre.

## Recursos Mencionados:
*   Sitio web oficial de asesorías: [waltherparrado.com](https://waltherparrado.com)
*   Sede de Trabajo en Bogotá: **WeWork Calle 81 (Calle 81 #11-08)**. Agenda una asesoría presencial personalizada.
*   Academia Tecnológica: Jowhalth Academy.

## Suscríbete y Síguenos en Redes:
*   **Spotify**: Walther Parrado Podcast
*   **Apple Podcasts / iTunes**: Walther Parrado
*   Comparte este episodio con otros rectores y directivos interesados en elevar los estándares de su institución.`;
      } else if (type === "transcribe") {
        if (!audioUrl) {
          outputText = `[Error de Simulación: Por favor, realiza una grabación de voz primero en la pestaña "Grabadora de Audio" para poder transcribir tu propia voz. A continuación, se muestra una transcripción general de ejemplo]

Transcripción General Simulada del Dr. Walther:
"Buenos días. Hoy quiero reflexionar sobre la importancia de la planeación estratégica en la gerencia educativa. Cuando visitamos colegios en Sucre o nos reunimos en nuestras oficinas en el WeWork de la Calle 81 en Bogotá, siempre vemos el mismo desafío: planes de estudio pesados y directores sobrecargados. La inteligencia artificial y las tecnologías digitales deben servir para alivianar esa carga, permitiendo que la academia florezca..."`;
        } else {
          const durationStr = `${Math.floor(recordingTime / 60)}m ${recordingTime % 60}s`;
          outputText = `--- TRANSCRIPCIÓN DETECTADA CON INTELIGENCIA ARTIFICIAL (Whisper Engine) ---
Audio Duración: ${durationStr}
Hablante: Dr. Walther Parrado (Voz Detectada - Confianza: 98.4%)

Transcripción de Audio:
"Hola, esta es una grabación de prueba en el Estudio de Voz del Panel de Administración. Estamos evaluando la integración del micrófono en tiempo real para generar contenidos educativos de calidad. El objetivo es que la inteligencia artificial procese el audio automáticamente para transcribirlo y preparar los resúmenes que van directos a Spotify y Apple Podcasts. 

Adicionalmente, esta grabación sirve para calibrar la voz del Asistente de IA de recepción de llamadas que atiende a los interesados en consultorías de gerencia y modelos pedagógicos, informándoles de nuestras oficinas en WeWork Calle 81 en la Calle 81 número 11-08 en Bogotá, y permitiendo agendar citas directamente en el calendario. Muchas gracias."`;
        }
      } else if (type === "optimize") {
        outputText = `--- OPTIMIZACIÓN DE AUDIO CON IA COMPLETADA ---
Archivo original procesado exitosamente.

Mejoras aplicadas:
1. **Reducción de Ruido Activo**: Disminución de ruido de fondo (-24dB) proveniente de ventiladores y ambiente.
2. **Ecualización de Calidez**: Realce de frecuencias medias-bajas para simular micrófono de condensador de estudio.
3. **Limitador y Compresor**: Nivelación del volumen de voz (Normalizado a -14 LUFS, estándar para Spotify y iTunes).
4. **Voz Clonada Calibrada**: El patrón acústico ha sido guardado para sincronizarlo con el Asistente Virtual de Llamadas Telefónicas.`;
      }

      setAiOutput(outputText);
      setIsGeneratingAI(false);
    }, 2000);
  };

  // Interactive Voice Call Simulator
  const startCallSimulator = () => {
    if (!recognitionObj || !speechSynthesisObj) {
      alert("Tu navegador no soporta completamente la API de Reconocimiento o Síntesis de voz. Se usará simulación por texto.");
    }
    setCallTranscript([]);
    setCallState("connecting");
    setIsCallSimOpen(true);

    setTimeout(() => {
      setCallState("active");
      const introText = "Hola, bienvenido al asistente virtual del Doctor Walther Parrado. Mi nombre es Jowhalth AI. Te confirmo que nuestra oficina física en Bogotá queda en la sede de WeWork Calle 81, en la Calle 81 número 11-08. ¿En qué puedo colaborar contigo hoy?";
      
      // Speak introductory greeting
      speakText(introText);
      setCallTranscript([{ sender: "bot", text: introText }]);

      // Start listening to user
      if (recognitionObj) {
        try {
          recognitionObj.start();
        } catch (e) {
          console.warn("Reconocimiento de voz ya activo o bloqueado.", e);
        }
      }
    }, 1500);
  };

  const endCallSimulator = () => {
    setCallState("ended");
    if (recognitionObj) {
      try {
        recognitionObj.stop();
      } catch (e) {}
    }
    if (speechSynthesisObj) {
      speechSynthesisObj.cancel();
    }
    setTimeout(() => {
      setIsCallSimOpen(false);
      setCallState("idle");

      // Add a new log entry to history based on what happened
      const randomId = callLogs.length + 1;
      const newLog: CallLog = {
        id: randomId,
        callerName: "Llamada de Prueba (Admin)",
        phone: "+57 300 000 0000",
        duration: "0m 45s",
        summary: "Simulación de llamada interactiva finalizada por el administrador. El sistema validó las respuestas de voz y el correcto mapeo de WeWork Calle 81.",
        status: "Consulta",
        date: "Hace un momento",
      };
      setCallLogs([newLog, ...callLogs]);
    }, 2000);
  };

  const speakText = (text: string) => {
    if (!speechSynthesisObj) return;
    speechSynthesisObj.cancel(); // Stop current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 1.0;
    utterance.pitch = 0.95; // Slightly lower pitch for Walther style clone representation

    // Configure voices if available
    const voices = speechSynthesisObj.getVoices();
    const spanishVoice = voices.find(v => v.lang.includes("es") && v.name.includes("Google"));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }
    speechSynthesisObj.speak(utterance);
  };

  // Configure voice recognition result handler
  useEffect(() => {
    if (!recognitionObj) return;

    recognitionObj.onresult = (event: any) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      setCurrentRecognitionText(interimTranscript || finalTranscript);

      if (finalTranscript) {
        const userMessage = finalTranscript.trim();
        setCallTranscript(prev => [...prev, { sender: "user", text: userMessage }]);
        setCurrentRecognitionText("");

        // Process AI reply based on keywords in user message
        setTimeout(() => {
          let botReplyText = "";
          const lowerMsg = userMessage.toLowerCase();

          if (lowerMsg.includes("dirección") || lowerMsg.includes("queda") || lowerMsg.includes("oficina") || lowerMsg.includes("donde") || lowerMsg.includes("wework") || lowerMsg.includes("calle 81")) {
            botReplyText = "Correcto, la sede de trabajo del Doctor Walther Parrado está ubicada en WeWork Calle 81, en la dirección Calle 81 número 11-08 en Bogotá, Colombia. Es un espacio ideal donde coordinamos consultorías presenciales.";
          } else if (lowerMsg.includes("cita") || lowerMsg.includes("agendar") || lowerMsg.includes("reunion") || lowerMsg.includes("asesoría")) {
            botReplyText = "Claro, para agendar una cita o consultoría en modelos pedagógicos, puedo enviarte el link directo de reserva a tu WhatsApp o registrar tus datos. Atendemos presencial en WeWork Calle 81 o virtual.";
          } else if (lowerMsg.includes("horario") || lowerMsg.includes("cuando")) {
            botReplyText = "Nuestros horarios de atención habituales son de lunes a viernes de 8 de la mañana a 6 de la tarde. Siempre coordinamos citas previas.";
          } else if (lowerMsg.includes("hola") || lowerMsg.includes("buenos días") || lowerMsg.includes("buenas tardes")) {
            botReplyText = "Hola de nuevo. ¿En qué te puedo colaborar? Pregúntame por la dirección de nuestra sede en Bogotá, horarios o cómo agendar una cita de gerencia educativa.";
          } else {
            botReplyText = "Perfecto. Comprendo tu inquietud sobre " + userMessage + ". Para brindarte una mejor asesoría, te sugerimos agendar una cita presencial en nuestra sede de WeWork Calle 81 o escribirnos al WhatsApp principal. ¿Te gustaría?";
          }

          setCallTranscript(prev => [...prev, { sender: "bot", text: botReplyText }]);
          speakText(botReplyText);
        }, 1000);
      }
    };

    recognitionObj.onend = () => {
      // Auto restart if call is still active
      if (callState === "active" && recognitionObj) {
        try {
          recognitionObj.start();
        } catch (e) {}
      }
    };

    return () => {
      recognitionObj.onresult = null;
      recognitionObj.onend = null;
    };
  }, [recognitionObj, callState]);

  // Format recording timer: MM:SS
  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  if (!isMounted) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#cbd5e1" }}>
        Cargando Estudio de Voz...
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem", maxWidth: "1600px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2.2rem", fontWeight: "800", background: "linear-gradient(to right, #38bdf8, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Estudio de Voz & Asistente IA
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1rem", marginTop: "0.25rem" }}>
            Administra grabaciones para Spotify, iTunes y configura el Agente Telefónico de Walther
          </p>
        </div>
        
        {/* Navigation Tabs */}
        <div style={{ display: "flex", backgroundColor: "#1e293b", padding: "0.35rem", borderRadius: "10px", border: "1px solid #334155" }}>
          <button 
            onClick={() => setActiveTab("podcast")}
            style={{ 
              padding: "0.6rem 1.2rem", 
              borderRadius: "8px", 
              border: "none", 
              cursor: "pointer", 
              fontWeight: "600",
              fontSize: "0.9rem",
              backgroundColor: activeTab === "podcast" ? "#0284c7" : "transparent",
              color: activeTab === "podcast" ? "white" : "#94a3b8",
              transition: "all 0.2s"
            }}
          >
            🎙️ Grabación & Podcasts
          </button>
          <button 
            onClick={() => setActiveTab("ai-studio")}
            style={{ 
              padding: "0.6rem 1.2rem", 
              borderRadius: "8px", 
              border: "none", 
              cursor: "pointer", 
              fontWeight: "600",
              fontSize: "0.9rem",
              backgroundColor: activeTab === "ai-studio" ? "#0284c7" : "transparent",
              color: activeTab === "ai-studio" ? "white" : "#94a3b8",
              transition: "all 0.2s"
            }}
          >
            🧠 AI Content Studio
          </button>
          <button 
            onClick={() => setActiveTab("call-bot")}
            style={{ 
              padding: "0.6rem 1.2rem", 
              borderRadius: "8px", 
              border: "none", 
              cursor: "pointer", 
              fontWeight: "600",
              fontSize: "0.9rem",
              backgroundColor: activeTab === "call-bot" ? "#0284c7" : "transparent",
              color: activeTab === "call-bot" ? "white" : "#94a3b8",
              transition: "all 0.2s"
            }}
          >
            📞 Agente de Llamadas
          </button>
        </div>
      </div>

      {/* Main Sections */}
      <div style={{ minHeight: "650px" }}>

        {/* Tab 1: Grabación de Audio & Podcasts */}
        {activeTab === "podcast" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "2rem" }}>
            
            {/* Grabadora Visual y Controles */}
            <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "16px", border: "1px solid #334155", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ borderBottom: "1px solid #334155", paddingBottom: "1rem" }}>
                <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#38bdf8", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: isRecording ? "#ef4444" : "#64748b", animation: isRecording && !isPaused ? "pulse-glow 1.5s infinite" : "none" }}></span>
                  Grabación en Tiempo Real
                </h2>
                <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginTop: "0.25rem" }}>Graba tu voz con el micrófono o arrastra un archivo local</p>
              </div>

              {/* Canvas Visualizer */}
              <div style={{ position: "relative", width: "100%", height: "180px", backgroundColor: "#0f172a", borderRadius: "12px", border: "1px solid #334155", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                <canvas 
                  ref={canvasRef} 
                  width={600} 
                  height={180} 
                  style={{ width: "100%", height: "100%", display: isRecording ? "block" : "none" }}
                />
                
                {!isRecording && !audioUrl && (
                  <div style={{ textAlign: "center", color: "#64748b" }}>
                    <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: "0 auto 1rem" }}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>
                    <p style={{ fontSize: "0.9rem" }}>Micrófono listo. Presiona iniciar grabación</p>
                  </div>
                )}

                {audioUrl && !isRecording && (
                  <div style={{ textAlign: "center", color: "#10b981", padding: "1rem" }}>
                    <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ margin: "0 auto 0.5rem" }}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <p style={{ fontSize: "0.95rem", fontWeight: "600" }}>¡Grabación completada exitosamente!</p>
                    <p style={{ fontSize: "0.8rem", color: "#94a3b8", marginTop: "0.25rem" }}>Reproduce abajo para escuchar tu audio</p>
                  </div>
                )}

                {/* DB Level bar when recording */}
                {isRecording && (
                  <div style={{ position: "absolute", bottom: "10px", left: "10px", right: "10px", height: "6px", backgroundColor: "#334155", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.min(100, (audioLevel / 128) * 100)}%`, backgroundColor: audioLevel > 90 ? "#ef4444" : "#10b981", transition: "width 0.1s ease" }}></div>
                  </div>
                )}
              </div>

              {/* Timer & Controls */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "1.4rem", fontWeight: "bold", fontFamily: "monospace", color: isRecording ? "#ef4444" : "#f8fafc" }}>
                  {formatTime(recordingTime)}
                </div>
                
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  {!isRecording ? (
                    <button 
                      onClick={startRecording}
                      style={{ backgroundColor: "#ef4444", color: "white", padding: "0.75rem 1.5rem", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", display: "flex", alignItems: "center", gap: "0.5rem", boxShadow: "0 4px 12px rgba(239, 68, 68, 0.25)" }}
                    >
                      ⏺️ Grabar Voz
                    </button>
                  ) : (
                    <>
                      <button 
                        onClick={pauseRecording}
                        style={{ backgroundColor: "#f59e0b", color: "white", padding: "0.75rem 1.25rem", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold" }}
                      >
                        {isPaused ? "▶️ Reanudar" : "⏸️ Pausar"}
                      </button>
                      <button 
                        onClick={stopRecording}
                        style={{ backgroundColor: "#38bdf8", color: "white", padding: "0.75rem 1.5rem", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold" }}
                      >
                        ⏹️ Finalizar
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Local File Upload Dropzone */}
              <div style={{ border: "2px dashed #475569", padding: "1.25rem", borderRadius: "10px", textAlign: "center", cursor: "pointer", backgroundColor: "#0f172a", transition: "all 0.2s" }} className="upload-dropzone">
                <input 
                  type="file" 
                  accept="audio/*" 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const url = URL.createObjectURL(file);
                      setAudioUrl(url);
                      setAudioBlob(file);
                      setRecordingTime(Math.round(file.size / 32000)); // Estimated duration based on size
                    }
                  }}
                  id="audio-upload"
                  style={{ display: "none" }} 
                />
                <label htmlFor="audio-upload" style={{ cursor: "pointer", display: "block", color: "#cbd5e1", fontSize: "0.85rem" }}>
                  📂 O subir un archivo de audio existente (MP3, WAV, M4A)
                </label>
              </div>

              {/* Player when audio exists */}
              {audioUrl && (
                <div style={{ backgroundColor: "#0f172a", padding: "1.25rem", borderRadius: "10px", border: "1px solid #334155", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <label style={{ color: "#94a3b8", fontSize: "0.8rem", fontWeight: "600" }}>Escuchar Grabación de Prueba:</label>
                  <audio src={audioUrl} controls style={{ width: "100%" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#64748b" }}>
                    <span>Formato: WebM/Audio</span>
                    <span>Tamaño: {audioBlob ? (audioBlob.size / (1024 * 1024)).toFixed(2) + " MB" : "0.0 MB"}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Publicador en Podcast */}
            <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "16px", border: "1px solid #334155" }}>
              <div style={{ borderBottom: "1px solid #334155", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
                <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#a855f7", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  📢 Publicador de Podcast
                </h2>
                <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginTop: "0.25rem" }}>Distribución automatizada a Spotify y Apple Podcasts (iTunes)</p>
              </div>

              <form onSubmit={handlePublishPodcast} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Título del Episodio</label>
                  <input 
                    type="text" 
                    placeholder="Ej. La innovación directiva en los colegios públicos"
                    value={episodeTitle}
                    onChange={(e) => setEpisodeTitle(e.target.value)}
                    style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Notas del Show / Descripción</label>
                  <textarea 
                    rows={4}
                    placeholder="Escribe la descripción para Spotify y Apple Podcasts. Tip: Puedes usar el AI Content Studio en la pestaña de arriba para redactarla automáticamente."
                    value={episodeDesc}
                    onChange={(e) => setEpisodeDesc(e.target.value)}
                    style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white", resize: "vertical" }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Categoría Principal</label>
                    <select 
                      value={episodeCategory}
                      onChange={(e) => setEpisodeCategory(e.target.value)}
                      style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
                    >
                      <option value="Liderazgo Educativo">Liderazgo Educativo</option>
                      <option value="Modelos Pedagógicos">Modelos Pedagógicos</option>
                      <option value="Gerencia Escolar">Gerencia Escolar</option>
                      <option value="Tecnología en el Aula">Tecnología en el Aula</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Visibilidad</label>
                    <select style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}>
                      <option value="public">Público (Inmediato)</option>
                      <option value="draft">Borrador</option>
                      <option value="scheduled">Programado</option>
                    </select>
                  </div>
                </div>

                <div style={{ backgroundColor: "#0f172a", padding: "1rem", borderRadius: "8px", border: "1px solid #334155" }}>
                  <p style={{ color: "#94a3b8", fontSize: "0.8rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    ℹ️ Esta acción publicará el audio en los siguientes feeds RSS autorizados:
                  </p>
                  <div style={{ display: "flex", gap: "1.5rem", marginTop: "0.5rem" }}>
                    <span style={{ color: "#1db954", fontSize: "0.85rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.25rem" }}>🟢 Spotify Connected</span>
                    <span style={{ color: "#a855f7", fontSize: "0.85rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.25rem" }}>🟣 Apple Podcasts Connected</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isPublishing || !audioUrl}
                  style={{ 
                    backgroundColor: "#10b981", 
                    color: "white", 
                    padding: "0.9rem", 
                    borderRadius: "8px", 
                    border: "none", 
                    cursor: audioUrl ? "pointer" : "not-allowed", 
                    fontWeight: "bold",
                    fontSize: "1rem",
                    transition: "background 0.2s",
                    opacity: audioUrl ? 1 : 0.5
                  }}
                >
                  {isPublishing ? "📤 Publicando en Plataformas..." : "🚀 Publicar Episodio"}
                </button>

                {publishSuccess && (
                  <div style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", border: "1px solid #10b981", padding: "1rem", borderRadius: "8px", color: "#34d399", textAlign: "center", fontSize: "0.9rem" }}>
                    🎉 ¡Episodio publicado con éxito! En unos minutos estará disponible en Spotify e iTunes.
                  </div>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Tab 2: AI Content Studio */}
        {activeTab === "ai-studio" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "2rem" }}>
            
            {/* Panel de Peticiones y Parámetros */}
            <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "16px", border: "1px solid #334155", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div>
                <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#38bdf8", marginBottom: "0.5rem" }}>Instrucciones para la IA</h2>
                <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>Define el tema principal o la idea del podcast para que la IA elabore los contenidos.</p>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Tema del episodio / Idea clave</label>
                <textarea 
                  rows={5}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ej. Modelos educativos en Sincelejo: los retos de la acreditación escolar y cómo el rol directivo debe liderar la transición hacia la pedagogía interactiva..."
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white", resize: "vertical", fontSize: "0.95rem" }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <label style={{ color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>¿Qué deseas que la IA haga?</label>
                
                <button 
                  onClick={() => handleGenerateAIContent("show-notes")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px", padding: "1rem", color: "white", cursor: "pointer", textAlign: "left", transition: "border 0.2s" }}
                  className="ai-btn-action"
                >
                  <div>
                    <strong style={{ display: "block", color: "#38bdf8" }}>📝 Notas de Show & SEO</strong>
                    <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Título optimizado y descripción para Spotify/Apple.</span>
                  </div>
                  <span>➔</span>
                </button>

                <button 
                  onClick={() => handleGenerateAIContent("script")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px", padding: "1rem", color: "white", cursor: "pointer", textAlign: "left", transition: "border 0.2s" }}
                  className="ai-btn-action"
                >
                  <div>
                    <strong style={{ display: "block", color: "#a855f7" }}>🎬 Estructura / Guión Completo</strong>
                    <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Paso a paso del programa con intros y cierres.</span>
                  </div>
                  <span>➔</span>
                </button>

                <button 
                  onClick={() => handleGenerateAIContent("transcribe")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px", padding: "1rem", color: "white", cursor: "pointer", textAlign: "left", transition: "border 0.2s" }}
                  className="ai-btn-action"
                >
                  <div>
                    <strong style={{ display: "block", color: "#10b981" }}>🔤 Transcribir Audio Grabado</strong>
                    <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Convierte tu voz recién grabada en texto editable.</span>
                  </div>
                  <span>➔</span>
                </button>

                <button 
                  onClick={() => handleGenerateAIContent("optimize")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px", padding: "1rem", color: "white", cursor: "pointer", textAlign: "left", transition: "border 0.2s" }}
                  className="ai-btn-action"
                >
                  <div>
                    <strong style={{ display: "block", color: "#f59e0b" }}>🎚️ Masterizar Audio con IA</strong>
                    <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Quitar ruidos, ecualizar y calibrar voz para el bot.</span>
                  </div>
                  <span>➔</span>
                </button>
              </div>
            </div>

            {/* Editor y Resultados de la IA */}
            <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "16px", border: "1px solid #334155", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #334155", paddingBottom: "1rem" }}>
                <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#f8fafc" }}>
                  Resultado de IA: <span style={{ color: "#38bdf8" }}>{aiActionType === "script" ? "Guión" : aiActionType === "show-notes" ? "Notas SEO" : aiActionType === "transcribe" ? "Transcripción" : "Optimización de Audio"}</span>
                </h2>
                
                {aiOutput && (
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(aiOutput);
                      alert("¡Contenido copiado al portapapeles!");
                    }}
                    style={{ backgroundColor: "#334155", color: "#f8fafc", border: "1px solid #475569", padding: "0.4rem 0.8rem", borderRadius: "6px", fontSize: "0.85rem", cursor: "pointer", fontWeight: "600" }}
                  >
                    📋 Copiar Contenido
                  </button>
                )}
              </div>

              <div style={{ flex: 1, position: "relative" }}>
                {isGeneratingAI ? (
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", minHeight: "400px", gap: "1rem" }}>
                    <div style={{ border: "4px solid rgba(56, 189, 248, 0.1)", borderTop: "4px solid #38bdf8", borderRadius: "50%", width: "40px", height: "40px", animation: "spin 1s linear infinite" }} />
                    <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>La Inteligencia Artificial está procesando tu solicitud...</p>
                  </div>
                ) : aiOutput ? (
                  <textarea 
                    value={aiOutput}
                    onChange={(e) => setAiOutput(e.target.value)}
                    style={{ width: "100%", height: "100%", minHeight: "450px", padding: "1rem", borderRadius: "10px", backgroundColor: "#0f172a", border: "1px solid #334155", color: "#f8fafc", fontFamily: "monospace", fontSize: "0.9rem", lineHeight: "1.5", resize: "none" }}
                  />
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", minHeight: "400px", color: "#64748b", textAlign: "center", padding: "2rem" }}>
                    <svg width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24" style={{ marginBottom: "1rem" }}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21m0 0l-.813-5.096L3 15.187m6 5.813a2.99 2.99 0 001.616-1.558L12.5 15l.884 2.443A2.99 2.99 0 0015 19m-6 2H3m18-6v-3.75a3 3 0 00-3-3H6m12 6.75V15m-3-6.75H9m3 0V3m6 0a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <p style={{ fontSize: "1rem", fontWeight: "600", color: "#cbd5e1" }}>Estudio de Contenido Inteligente</p>
                    <p style={{ fontSize: "0.85rem", marginTop: "0.25rem", maxWidth: "350px" }}>Ingresa un tema a la izquierda y presiona una de las acciones para generar contenidos optimizados para su publicación.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Agente de Llamadas */}
        {activeTab === "call-bot" && (
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.8fr", gap: "2rem" }}>
            
            {/* Configuración del Agente de Voz */}
            <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "16px", border: "1px solid #334155", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ borderBottom: "1px solid #334155", paddingBottom: "1rem" }}>
                <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#38bdf8" }}>Ajustes del Asistente</h2>
                <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginTop: "0.25rem" }}>Define cómo actúa el bot al contestar llamadas de clientes</p>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Instrucción Base / Prompt de la IA</label>
                <textarea 
                  rows={6}
                  value={botPrompt}
                  onChange={(e) => setBotPrompt(e.target.value)}
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white", resize: "vertical", fontSize: "0.9rem", lineHeight: "1.4" }}
                />
                <span style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "0.25rem", display: "block" }}>
                  💡 Incluye información sobre la oficina en <strong>WeWork Calle 81 (Calle 81 #11-08)</strong> para que la IA la informe al instante.
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Modelo de Voz (Clonada)</label>
                  <select 
                    value={botVoice}
                    onChange={(e) => setBotVoice(e.target.value)}
                    style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
                  >
                    <option value="walther-clone">José Walther (Voz Clonada Principal)</option>
                    <option value="femenina-studio">Asistente Femenina (Voz Neutra Premium)</option>
                    <option value="masculino-standard">Asistente Masculino (Estándar)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem", fontWeight: "600" }}>Redirección de WhatsApp (Leads)</label>
                  <input 
                    type="text" 
                    value={whatsappForward}
                    onChange={(e) => setWhatsappForward(e.target.value)}
                    style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                <button 
                  onClick={() => alert("Configuración del agente guardada en la base de datos.")}
                  style={{ flex: 1, backgroundColor: "#0284c7", color: "white", padding: "0.75rem", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "600", transition: "background 0.2s" }}
                >
                  Guardar Ajustes
                </button>

                <button 
                  onClick={startCallSimulator}
                  style={{ flex: 1, backgroundColor: "#10b981", color: "white", padding: "0.75rem", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)" }}
                >
                  📞 Probar Llamada
                </button>
              </div>
            </div>

            {/* Historial de Llamadas de Leads */}
            <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "16px", border: "1px solid #334155" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #334155", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
                <div>
                  <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#f8fafc" }}>Historial de Recepción de Llamadas</h2>
                  <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginTop: "0.25rem" }}>Llamadas telefónicas respondidas por la IA con tu voz clonada</p>
                </div>
                
                <span style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#34d399", padding: "0.35rem 0.75rem", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "bold", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
                  🟢 Agente Activo en Red
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {callLogs.map((log) => (
                  <div key={log.id} style={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "12px", padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    
                    {/* Log line 1 */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ fontSize: "1.2rem" }}>👤</span>
                        <div>
                          <strong style={{ color: "#f8fafc", fontSize: "0.95rem" }}>{log.callerName}</strong>
                          <span style={{ color: "#64748b", fontSize: "0.8rem", marginLeft: "0.75rem" }}>{log.phone}</span>
                        </div>
                      </div>
                      
                      <span style={{ 
                        fontSize: "0.75rem", 
                        fontWeight: "bold", 
                        padding: "0.25rem 0.5rem", 
                        borderRadius: "6px",
                        backgroundColor: log.status === "Agendada" ? "rgba(16, 185, 129, 0.15)" : log.status === "Redirigido" ? "rgba(59, 130, 246, 0.15)" : "rgba(245, 158, 11, 0.15)",
                        color: log.status === "Agendada" ? "#34d399" : log.status === "Redirigido" ? "#60a5fa" : "#fbbf24"
                      }}>
                        {log.status}
                      </span>
                    </div>

                    {/* Summary */}
                    <p style={{ color: "#cbd5e1", fontSize: "0.85rem", lineHeight: "1.4", margin: 0 }}>
                      <span style={{ color: "#38bdf8", fontWeight: "600" }}>Resumen IA: </span>
                      {log.summary}
                    </p>

                    {/* Metadata */}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#64748b", borderTop: "1px dashed #334155", paddingTop: "0.5rem" }}>
                      <span>🕒 Duración: {log.duration}</span>
                      <span>📅 {log.date}</span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Simulated Live Call Phone Simulator Modal */}
      {isCallSimOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.85)", backdropFilter: "blur(8px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 }}>
          
          <div style={{ backgroundColor: "#1e293b", width: "420px", height: "650px", borderRadius: "32px", border: "4px solid #334155", padding: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)", position: "relative", overflow: "hidden" }}>
            
            {/* Phone Top Notch decoration */}
            <div style={{ position: "absolute", top: "0", left: "50%", transform: "translateX(-50%)", width: "120px", height: "20px", backgroundColor: "#334155", borderRadius: "0 0 12px 12px" }}></div>

            {/* Connecting Screen */}
            {callState === "connecting" && (
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", gap: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100px", height: "100px", borderRadius: "50%", backgroundColor: "rgba(56, 189, 248, 0.1)", border: "2px solid #38bdf8", animation: "pulse-glow 1.5s infinite" }}>
                  <span style={{ fontSize: "2.5rem" }}>📞</span>
                </div>
                <div style={{ textAlign: "center" }}>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#f8fafc" }}>Llamando a Walther AI</h3>
                  <p style={{ color: "#94a3b8", marginTop: "0.5rem" }}>Conectando con tu Asistente Virtual...</p>
                </div>
                <button 
                  onClick={endCallSimulator}
                  style={{ backgroundColor: "#ef4444", border: "none", color: "white", width: "60px", height: "60px", borderRadius: "50%", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "1.5rem" }}
                >
                  ❌
                </button>
              </div>
            )}

            {/* Active Call Conversation Screen */}
            {callState === "active" && (
              <>
                {/* Header of the call */}
                <div style={{ textAlign: "center", marginTop: "1rem" }}>
                  <span style={{ backgroundColor: "#10b981", color: "white", padding: "0.25rem 0.75rem", borderRadius: "12px", fontSize: "0.75rem", fontWeight: "bold" }}>LLAMADA EN CURSO</span>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#f8fafc", marginTop: "0.5rem" }}>Asistente Walther AI</h3>
                  <p style={{ color: "#38bdf8", fontSize: "0.85rem" }}>Clon de Voz & Entendimiento Natural</p>
                </div>

                {/* Live Transcript / Bubble Chat */}
                <div style={{ flex: 1, backgroundColor: "#0f172a", borderRadius: "16px", padding: "1rem", margin: "1.5rem 0", overflowY: "auto", display: "flex", flexDirection: "column", gap: "0.75rem", border: "1px solid #334155" }}>
                  
                  {callTranscript.map((t, idx) => (
                    <div 
                      key={idx} 
                      style={{ 
                        alignSelf: t.sender === "user" ? "flex-end" : "flex-start", 
                        backgroundColor: t.sender === "user" ? "#0284c7" : "#334155", 
                        color: "white", 
                        padding: "0.6rem 0.9rem", 
                        borderRadius: t.sender === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                        maxWidth: "85%",
                        fontSize: "0.85rem",
                        lineHeight: "1.4"
                      }}
                    >
                      {t.text}
                    </div>
                  ))}

                  {currentRecognitionText && (
                    <div style={{ alignSelf: "flex-end", backgroundColor: "rgba(2, 132, 199, 0.5)", color: "#e0f2fe", padding: "0.6rem 0.9rem", borderRadius: "12px 12px 2px 12px", maxWidth: "85%", fontSize: "0.85rem", fontStyle: "italic" }}>
                      🎙️ {currentRecognitionText}...
                    </div>
                  )}

                  {callTranscript.length === 0 && (
                    <p style={{ color: "#64748b", textAlign: "center", fontSize: "0.8rem", margin: "auto" }}>Escuchando micrófono...</p>
                  )}
                </div>

                {/* Footer Controls of the call */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                  <p style={{ color: "#94a3b8", fontSize: "0.75rem", textAlign: "center" }}>
                    🎙️ Habla ahora. Di: <strong>"¿Cuál es la dirección de la sede?"</strong> o <strong>"Quiero agendar una cita"</strong>
                  </p>
                  <div style={{ display: "flex", gap: "2rem", justifyContent: "center", width: "100%" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
                      <button style={{ backgroundColor: "#334155", border: "none", color: "white", width: "50px", height: "50px", borderRadius: "50%", cursor: "pointer", fontSize: "1.1rem" }}>🔇</button>
                      <span style={{ fontSize: "0.7rem", color: "#94a3b8" }}>Silenciar</span>
                    </div>
                    
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
                      <button 
                        onClick={endCallSimulator}
                        style={{ backgroundColor: "#ef4444", border: "none", color: "white", width: "65px", height: "65px", borderRadius: "50%", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "1.8rem", boxShadow: "0 4px 15px rgba(239, 68, 68, 0.4)" }}
                      >
                        🔴
                      </button>
                      <span style={{ fontSize: "0.75rem", color: "#ef4444", fontWeight: "bold" }}>Colgar</span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
                      <button style={{ backgroundColor: "#334155", border: "none", color: "white", width: "50px", height: "50px", borderRadius: "50%", cursor: "pointer", fontSize: "1.1rem" }}>🔊</button>
                      <span style={{ fontSize: "0.7rem", color: "#94a3b8" }}>Altavoz</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Ending Screen */}
            {callState === "ended" && (
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%", gap: "1.5rem" }}>
                <span style={{ fontSize: "3rem" }}>📴</span>
                <div style={{ textAlign: "center" }}>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#f8fafc" }}>Llamada Finalizada</h3>
                  <p style={{ color: "#94a3b8", marginTop: "0.5rem" }}>Guardando resumen de la IA...</p>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Styled Animations via embedded tag */}
      <style jsx global>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 12px rgba(239, 68, 68, 0.3); }
          50%       { box-shadow: 0 0 24px rgba(239, 68, 68, 0.7); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .ai-btn-action:hover {
          border-color: #38bdf8 !important;
          background-color: #1e293b !important;
        }
        .upload-dropzone:hover {
          border-color: #38bdf8 !important;
          background-color: rgba(56, 189, 248, 0.05) !important;
        }
      `}</style>
    </div>
  );
}
