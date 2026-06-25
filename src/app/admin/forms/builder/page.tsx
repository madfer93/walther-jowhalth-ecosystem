"use client";
import { useState } from "react";
import Link from "next/link";

type QuestionType = "text" | "textarea" | "select" | "radio" | "checkbox";

interface Question {
  id: string;
  type: QuestionType;
  title: string;
  options?: string[];
  required: boolean;
}

export default function FormBuilder() {
  const [formTitle, setFormTitle] = useState("Nuevo Formulario");
  const [formDescription, setFormDescription] = useState("Descripción del formulario...");
  const [questions, setQuestions] = useState<Question[]>([]);

  const addQuestion = (type: QuestionType) => {
    const newQuestion: Question = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title: "Nueva pregunta",
      required: false,
      options: (type === "select" || type === "radio" || type === "checkbox") ? ["Opción 1"] : undefined,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestionTitle = (id: string, newTitle: string) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, title: newTitle } : q));
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <Link href="/admin/forms" style={{ color: "#94a3b8", textDecoration: "none" }}>&larr; Volver</Link>
        <button style={{ backgroundColor: "#9333ea", color: "white", padding: "0.75rem 1.5rem", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "600" }}>
          Guardar Formulario
        </button>
      </div>
      
      {/* Form Header */}
      <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "12px", border: "1px solid #334155", borderTop: "8px solid #9333ea", marginBottom: "1.5rem" }}>
        <input 
          type="text" 
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          style={{ width: "100%", fontSize: "2rem", fontWeight: "bold", backgroundColor: "transparent", border: "none", borderBottom: "1px solid #475569", color: "white", marginBottom: "1rem", outline: "none", paddingBottom: "0.5rem" }}
        />
        <input 
          type="text" 
          value={formDescription}
          onChange={(e) => setFormDescription(e.target.value)}
          style={{ width: "100%", fontSize: "1rem", backgroundColor: "transparent", border: "none", color: "#cbd5e1", outline: "none" }}
        />
      </div>

      {/* Questions */}
      {questions.map((q, index) => (
        <div key={q.id} style={{ backgroundColor: "#1e293b", padding: "1.5rem", borderRadius: "12px", border: "1px solid #334155", marginBottom: "1.5rem", position: "relative" }}>
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <input 
              type="text" 
              value={q.title}
              onChange={(e) => updateQuestionTitle(q.id, e.target.value)}
              style={{ flex: 1, padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white", fontSize: "1.1rem" }}
            />
            <select 
              value={q.type}
              onChange={(e) => {
                const newType = e.target.value as QuestionType;
                setQuestions(questions.map(quest => quest.id === q.id ? { ...quest, type: newType, options: (newType === "select" || newType === "radio" || newType === "checkbox") && !quest.options ? ["Opción 1"] : quest.options } : quest));
              }}
              style={{ padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
            >
              <option value="text">Respuesta corta</option>
              <option value="textarea">Párrafo</option>
              <option value="radio">Opción múltiple</option>
              <option value="checkbox">Casillas</option>
              <option value="select">Desplegable</option>
            </select>
          </div>

          {/* Question Preview/Options */}
          {q.type === "text" && <input type="text" disabled placeholder="Texto de respuesta corta" style={{ width: "50%", padding: "0.5rem", border: "none", borderBottom: "1px dashed #475569", backgroundColor: "transparent", color: "#64748b" }} />}
          {q.type === "textarea" && <input type="text" disabled placeholder="Texto de respuesta larga" style={{ width: "80%", padding: "0.5rem", border: "none", borderBottom: "1px dashed #475569", backgroundColor: "transparent", color: "#64748b" }} />}
          
          {(q.type === "radio" || q.type === "checkbox" || q.type === "select") && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {q.options?.map((opt, optIndex) => (
                <div key={optIndex} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  {q.type === "radio" && <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: "2px solid #475569" }} />}
                  {q.type === "checkbox" && <div style={{ width: "16px", height: "16px", borderRadius: "2px", border: "2px solid #475569" }} />}
                  {q.type === "select" && <span style={{ color: "#475569" }}>{optIndex + 1}.</span>}
                  
                  <input 
                    type="text" 
                    value={opt} 
                    onChange={(e) => {
                      const newOptions = [...(q.options || [])];
                      newOptions[optIndex] = e.target.value;
                      setQuestions(questions.map(quest => quest.id === q.id ? { ...quest, options: newOptions } : quest));
                    }}
                    style={{ flex: 1, padding: "0.5rem", border: "none", borderBottom: "1px solid #334155", backgroundColor: "transparent", color: "white", outline: "none" }}
                  />
                  <button 
                    onClick={() => {
                      const newOptions = [...(q.options || [])];
                      newOptions.splice(optIndex, 1);
                      setQuestions(questions.map(quest => quest.id === q.id ? { ...quest, options: newOptions } : quest));
                    }}
                    style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "1.2rem" }}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button 
                onClick={() => {
                  const newOptions = [...(q.options || []), `Opción ${(q.options?.length || 0) + 1}`];
                  setQuestions(questions.map(quest => quest.id === q.id ? { ...quest, options: newOptions } : quest));
                }}
                style={{ alignSelf: "flex-start", background: "transparent", border: "none", color: "#38bdf8", cursor: "pointer", padding: "0.5rem 0", fontSize: "0.9rem" }}
              >
                + Añadir opción
              </button>
            </div>
          )}

          {/* Question Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "1rem", marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid #334155" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem" }}>
              <input 
                type="checkbox" 
                checked={q.required}
                onChange={(e) => setQuestions(questions.map(quest => quest.id === q.id ? { ...quest, required: e.target.checked } : quest))}
              />
              Obligatorio
            </label>
            <div style={{ width: "1px", height: "20px", backgroundColor: "#334155" }} />
            <button 
              onClick={() => setQuestions(questions.filter(quest => quest.id !== q.id))}
              style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer" }}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}

      {/* Add Tool Bar */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => addQuestion("text")} style={{ backgroundColor: "#334155", color: "white", padding: "0.5rem 1rem", borderRadius: "100px", border: "none", cursor: "pointer", fontSize: "0.9rem" }}>+ Añadir Pregunta</button>
      </div>
    </div>
  );
}
