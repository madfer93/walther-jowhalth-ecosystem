# Tareas de Integración: Estudio de Grabación de Voz & Asistente de IA

- [x] Modificar la barra lateral del panel administrativo (`src/app/admin/layout.tsx`) para incluir el enlace al Estudio de Voz con su respectivo icono.
- [x] Crear la página principal `/admin/voice` (`src/app/admin/voice/page.tsx`).
    - [x] Estructura general de navegación de pestañas (Grabación, Generador IA, Asistente de Llamadas).
    - [x] Pestaña 1: Grabación de Audio & Publicación:
        - [x] Lógica de `MediaRecorder` para iniciar, pausar, reanudar y detener grabaciones.
        - [x] Visualizador de canvas animado usando la API Web Audio (`AnalyserNode`).
        - [x] Reproductor de preescucha integrado y control de subida de archivos alternativos.
    - [x] Pestaña 2: Generador de Contenido IA:
        - [x] Simulador inteligente de transcripción y optimización.
        - [x] Generador de guiones, títulos y notas SEO con copiado rápido.
    - [x] Pestaña 3: Historial & Simulador de Llamadas:
        - [x] Panel de configuración del agente (prompt, tono, idioma, webhook) con la dirección WeWork Calle 81 (#11-08) integrada.
        - [x] Historial detallado de llamadas.
        - [x] Teléfono virtual interactivo usando `SpeechSynthesis` y `webkitSpeechRecognition` para simular llamadas de voz dinámicas en tiempo real.
- [x] Corregir advertencias y errores de tipos TypeScript (`dataArrayRef`).
- [ ] Validar la compilación del proyecto (`npm run build`).
- [ ] Crear el reporte de Walkthrough con capturas/detalles del funcionamiento.
