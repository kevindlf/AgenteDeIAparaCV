export type Locale = "es" | "en";

export const locales: Locale[] = ["es", "en"];

export const dict = {
  es: {
    appName: "Career Coach",
    masthead: {
      issue: "Edición Nº 01",
      year: "Vol. I · MMXXVI",
      established: "Fundado 2026",
      kicker: "El atelier de postulaciones",
      title1: "Career",
      title2: "Coach",
      tagline: "Un atelier editorial para reescribir CVs, redactar cartas y ensayar entrevistas.",
    },
    tagline: "Adapta tu CV, escribe tu carta y practica entrevistas con IA.",
    tabs: {
      tailor: "Adaptar CV",
      coverLetter: "Carta de presentación",
      interview: "Entrevista",
    },
    chapters: {
      tailor: "I",
      coverLetter: "II",
      interview: "III",
    },
    sections: {
      cv: "§ 01 — Tu CV",
      jd: "§ 02 — La postulación",
      action: "§ 03 — Composición",
      output: "Manuscrito",
    },
    cta: {
      kicker: "PULSAR PARA COMPONER",
    },
    cv: {
      label: "Tu CV (texto plano)",
      placeholder: "Pega aquí el contenido de tu CV…",
    },
    upload: {
      title: "Subir CV (PDF o imagen)",
      hint: "Arrastra archivos aquí o hacé clic para seleccionar. PDF, PNG, JPG, WEBP. Hasta 5 archivos, 10MB cada uno.",
      browse: "Seleccionar archivos",
      processing: "Extrayendo información del CV…",
      success: "CV extraído. Revisalo y editalo si hace falta.",
      replaceWarning: "Esto reemplazará el texto actual del CV.",
      tooLarge: "Algún archivo supera 10MB.",
      unsupported: "Solo se aceptan PDF, PNG, JPG, WEBP, GIF.",
      failed: "No se pudo extraer el CV. Intentá de nuevo.",
    },
    jd: {
      label: "Descripción del puesto",
      placeholder: "Pega aquí la descripción del puesto al que aplicas…",
    },
    actions: {
      generate: "Generar",
      generating: "Generando…",
      stop: "Detener",
      copy: "Copiar",
      copied: "Copiado",
      clear: "Limpiar",
    },
    output: {
      empty: "El manuscrito aparecerá aquí.",
      heading: "Manuscrito",
      ref: "Nº 0001",
      typesetting: "Componiendo manuscrito",
    },
    errors: {
      missingInputs: "Pega tu CV y la descripción del puesto antes de generar.",
      generic: "Ocurrió un error generando el resultado. Intentá de nuevo.",
    },
    soon: "Próximamente",
  },
  en: {
    appName: "Career Coach",
    masthead: {
      issue: "Issue Nº 01",
      year: "Vol. I · MMXXVI",
      established: "Est. 2026",
      kicker: "The application atelier",
      title1: "Career",
      title2: "Coach",
      tagline: "An editorial workspace for tailoring résumés, drafting cover letters, and rehearsing interviews.",
    },
    tagline: "Tailor your resume, draft your cover letter, and rehearse interviews with AI.",
    tabs: {
      tailor: "Tailor Résumé",
      coverLetter: "Cover Letter",
      interview: "Interview",
    },
    chapters: {
      tailor: "I",
      coverLetter: "II",
      interview: "III",
    },
    sections: {
      cv: "§ 01 — Your résumé",
      jd: "§ 02 — The job posting",
      action: "§ 03 — Composition",
      output: "Manuscript",
    },
    cta: {
      kicker: "PRESS TO COMPOSE",
    },
    cv: {
      label: "Your resume (plain text)",
      placeholder: "Paste your resume content here…",
    },
    upload: {
      title: "Upload resume (PDF or image)",
      hint: "Drag files here or click to select. PDF, PNG, JPG, WEBP. Up to 5 files, 10MB each.",
      browse: "Select files",
      processing: "Extracting resume content…",
      success: "Resume extracted. Review and edit if needed.",
      replaceWarning: "This will replace the current resume text.",
      tooLarge: "One of the files exceeds 10MB.",
      unsupported: "Only PDF, PNG, JPG, WEBP, GIF are supported.",
      failed: "Failed to extract the resume. Please try again.",
    },
    jd: {
      label: "Job description",
      placeholder: "Paste the job description you're applying to…",
    },
    actions: {
      generate: "Generate",
      generating: "Generating…",
      stop: "Stop",
      copy: "Copy",
      copied: "Copied",
      clear: "Clear",
    },
    output: {
      empty: "The manuscript will appear here.",
      heading: "Manuscript",
      ref: "Nº 0001",
      typesetting: "Setting type",
    },
    errors: {
      missingInputs: "Paste your resume and the job description before generating.",
      generic: "Something went wrong generating the result. Please try again.",
    },
    soon: "Coming soon",
  },
} as const;

export type Dict = (typeof dict)[Locale];
