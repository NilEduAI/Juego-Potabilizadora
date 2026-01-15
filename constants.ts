import { StageConfig, InteractionType } from './types';

// Spacing factor increased to prevent text overlap
const SPACING = 15;

export const STAGES: StageConfig[] = [
  {
    id: 0,
    title: "1. Captación y Origen",
    technicalName: "Captación",
    shortDescription: "Sistemas de Azud, Pozos y Galerías de Infiltración.",
    position: [0, 2, 0],
    color: "#4ade80",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Analizar Fuente Hídrica",
    educationalContent: [
      {
        title: "Azud (Presa)",
        description: "Pequeña presa para elevar el nivel del río y facilitar la entrada por gravedad.",
        pros: "Simple y efectivo.",
        cons: "Impacto visual y en fauna."
      },
      {
        title: "Pozos y Galerías",
        description: "Captación de agua subterránea o subálvea (bajo el río).",
        pros: "Agua pre-filtrada naturalmente por el terreno.",
        cons: "Requiere bombeo energético."
      }
    ],
    quizData: [
      {
        id: 1,
        question: "Según el PDF, ¿qué función tiene un 'Azud' en la captación superficial?",
        options: [
          { id: 'a', text: "Filtrar el agua.", isCorrect: false, feedback: "Incorrecto." },
          { id: 'b', text: "Dificultar el paso del agua para desviarla a la estación.", isCorrect: true, feedback: "Correcto. Eleva la lámina de agua para captarla." },
          { id: 'c', text: "Clorar el río.", isCorrect: false, feedback: "Falso." }
        ]
      },
      {
        id: 2,
        question: "¿Qué ventaja tienen las Galerías de Infiltración frente a la captación directa?",
        options: [
          { id: 'a', text: "El agua ya pasa por un filtro natural (arena/grava).", isCorrect: true, feedback: "Correcto. Usan el terreno como primer filtro." },
          { id: 'b', text: "Son más baratas de construir.", isCorrect: false, feedback: "Suelen ser obras complejas." },
          { id: 'c', text: "No requieren bombas.", isCorrect: false, feedback: "Falso, suelen requerir impulsión." }
        ]
      }
    ]
  },
  {
    id: 1,
    title: "2. Pretratamiento Físico",
    technicalName: "Desbaste y Dessorrat",
    shortDescription: "Rejas (1-10cm), Tamices (1-10mm) y Canales.",
    position: [SPACING * 1, 1.5, 0],
    color: "#a3a3a3",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Inspeccionar Rejas",
    quizData: [
      {
        id: 1,
        question: "Diferencia entre Desbaste y Tamisat según el tamaño de paso:",
        options: [
          { id: 'a', text: "Desbaste (2-10 cm) y Tamisat (1-10 mm).", isCorrect: true, feedback: "Correcto. El desbaste elimina troncos/trapos, el tamiz hojas/insectos." },
          { id: 'b', text: "Son lo mismo.", isCorrect: false, feedback: "Incorrecto." },
          { id: 'c', text: "El tamiz es para rocas grandes.", isCorrect: false, feedback: "Falso." }
        ]
      },
      {
        id: 2,
        question: "En el Dessorrador Longitudinal, ¿por qué se reduce la velocidad del agua?",
        options: [
          { id: 'a', text: "Para que las arenas sedimenten por gravedad.", isCorrect: true, feedback: "Correcto. Se eliminan partículas >0.2mm (200 micras)." },
          { id: 'b', text: "Para mezclar reactivos.", isCorrect: false, feedback: "Eso es en coagulación." },
          { id: 'c', text: "Para oxigenar.", isCorrect: false, feedback: "No es el objetivo principal." }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "3. Química: Coagulación",
    technicalName: "Coagulación-Floculación",
    shortDescription: "Sales de Hierro/Aluminio y Polielectrolitos.",
    position: [SPACING * 2, 1.2, 0],
    color: "#8b5cf6",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Ajustar Dosis Química",
    quizData: [
      {
        id: 1,
        question: "¿Qué reactivos se usan como 'Coagulantes' para desestabilizar coloides?",
        options: [
          { id: 'a', text: "Sales metálicas de Hierro (FeCl3) o Aluminio.", isCorrect: true, feedback: "Correcto. Neutralizan la carga de las partículas." },
          { id: 'b', text: "Cloro gas.", isCorrect: false, feedback: "Eso es desinfectante." },
          { id: 'c', text: "Polielectrolitos solamente.", isCorrect: false, feedback: "Esos son floculantes (ayudantes)." }
        ]
      },
      {
        id: 2,
        question: "¿Qué ocurre en la etapa de Floculación (mezcla lenta)?",
        options: [
          { id: 'a', text: "Se rompen las partículas.", isCorrect: false, feedback: "Falso." },
          { id: 'b', text: "Los polielectrolitos 'abrazan' los coágulos formando flóculos grandes.", isCorrect: true, feedback: "Correcto. Requiere agitación suave (20-45 min)." },
          { id: 'c', text: "Se añade ozono.", isCorrect: false, feedback: "Incorrecto." }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "4. Clarificación",
    technicalName: "Sedimentación / DAF",
    shortDescription: "Separación de fangos por gravedad o flotación.",
    position: [SPACING * 3, 0.8, 0],
    color: "#fb923c",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Revisar Fangos",
    quizData: [
      {
        id: 1,
        question: "Si las partículas flotan en vez de caer, ¿qué sistema alternativo a la decantación usamos?",
        options: [
          { id: 'a', text: "DAF (Flotación por Aire Disuelto).", isCorrect: true, feedback: "Correcto. Microburbujas elevan los sólidos a la superficie." },
          { id: 'b', text: "Centrifugación.", isCorrect: false, feedback: "No habitual en línea de agua." },
          { id: 'c', text: "Filtro de arena.", isCorrect: false, feedback: "Se colmataría rápido." }
        ]
      },
      {
        id: 2,
        question: "¿Qué porcentaje de sólidos coloidales elimina el proceso de clarificación (coag+decant)?",
        options: [
          { id: 'a', text: "100%", isCorrect: false, feedback: "Imposible." },
          { id: 'b', text: "60-70%", isCorrect: true, feedback: "Correcto según el PDF." },
          { id: 'c', text: "10%", isCorrect: false, feedback: "Muy poco." }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "5. Filtración Doble",
    technicalName: "Arena y Carbón Activo",
    shortDescription: "Filtros de Arena y GAC (3000 m²/g).",
    position: [SPACING * 4, 1.0, 0],
    color: "#3b82f6",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Verificar Lechos",
    quizData: [
      {
        id: 1,
        question: "¿Qué función específica tiene el Carbón Activo Granular (GAC)?",
        options: [
          { id: 'a', text: "Solo filtrar partículas grandes.", isCorrect: false, feedback: "Falso." },
          { id: 'b', text: "Adsorber contaminantes orgánicos, pesticidas y eliminar cloro.", isCorrect: true, feedback: "Correcto. Gracias a su superficie de 3000 m²/g." },
          { id: 'c', text: "Añadir sales.", isCorrect: false, feedback: "Falso." }
        ]
      },
      {
        id: 2,
        question: "¿Cómo se limpian los filtros de arena cuando se ensucian?",
        options: [
          { id: 'a', text: "Se tiran a la basura.", isCorrect: false, feedback: "No sostenible." },
          { id: 'b', text: "Lavado a contracorriente (agua y aire hacia arriba).", isCorrect: true, feedback: "Correcto. Expande el lecho y libera la suciedad atrapada." },
          { id: 'c', text: "Se añade ácido.", isCorrect: false, feedback: "Incorrecto." }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "6. Desinfección",
    technicalName: "Cloración y UV",
    shortDescription: "Clor Gas/Hipoclorito y Túnel UV.",
    position: [SPACING * 5, 1.2, 0],
    color: "#06b6d4",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Control de Patógenos",
    quizData: [
      {
        id: 1,
        question: "Para que el Cloro sea eficaz formando Ácido Hipocloroso (HClO), ¿qué pH necesitamos?",
        options: [
          { id: 'a', text: "pH entre 4 y 6.", isCorrect: true, feedback: "Correcto. A pH alto se forma ión hipoclorito, menos desinfectante." },
          { id: 'b', text: "pH básico > 9.", isCorrect: false, feedback: "Ineficaz." },
          { id: 'c', text: "Cualquier pH.", isCorrect: false, feedback: "Falso." }
        ]
      },
      {
        id: 2,
        question: "¿Qué ventaja tiene el Cloro frente al Ozono o UV?",
        options: [
          { id: 'a', text: "Es más potente instantáneamente.", isCorrect: false, feedback: "El ozono es más potente." },
          { id: 'b', text: "Tiene efecto residual (permanece en la tubería).", isCorrect: true, feedback: "Correcto. Protege el agua hasta el grifo." },
          { id: 'c', text: "No huele.", isCorrect: false, feedback: "Falso." }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "7. Afinamiento: Membranas",
    technicalName: "Osmosis Inv. y EDR",
    shortDescription: "Eliminación de sales y virus al 99%.",
    position: [SPACING * 6, 1.5, 0],
    color: "#ec4899",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Gestión de Sales",
    quizData: [
      {
        id: 1,
        question: "La Ósmosis Inversa elimina el 90-99% de sales. ¿Qué genera como residuo?",
        options: [
          { id: 'a', text: "Nada, todo es agua pura.", isCorrect: false, feedback: "Imposible." },
          { id: 'b', text: "Un concentrado de sales o salmuera.", isCorrect: true, feedback: "Correcto. El rechazo contiene todas las impurezas." },
          { id: 'c', text: "Vapor de agua.", isCorrect: false, feedback: "Eso es destilación." }
        ]
      },
      {
        id: 2,
        question: "¿Qué proceso usa corriente eléctrica para separar iones?",
        options: [
          { id: 'a', text: "Electrodiálisis Reversible (EDR).", isCorrect: true, feedback: "Correcto. Usa membranas catiónicas y aniónicas." },
          { id: 'b', text: "Nanofiltración.", isCorrect: false, feedback: "Usa presión." },
          { id: 'c', text: "Cloración.", isCorrect: false, feedback: "Químico." }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "8. Afinamiento Final",
    technicalName: "Destilación y Resinas",
    shortDescription: "Agua ultrapura: Destilación y Intercambio Iónico.",
    position: [SPACING * 7, 1.8, 0],
    color: "#d946ef",
    interactionType: InteractionType.QUIZ,
    interactionLabel: "Agua Farmacéutica",
    quizData: [
      {
        id: 1,
        question: "¿Qué eliminan las Resinas de Intercambio Iónico?",
        options: [
          { id: 'a', text: "Solo bacterias.", isCorrect: false, feedback: "No eliminan microorganismos." },
          { id: 'b', text: "Iones, proteínas cargadas y metales pesados.", isCorrect: true, feedback: "Correcto. Intercambian H+ y OH-." },
          { id: 'c', text: "Arenas.", isCorrect: false, feedback: "Eso es pretatamiento." }
        ]
      },
      {
        id: 2,
        question: "¿Qué ventaja tiene la Destilación?",
        options: [
          { id: 'a', text: "Es muy barata.", isCorrect: false, feedback: "Requiere mucha energía (calor)." },
          { id: 'b', text: "Elimina 99.5% de impuresas por cambio de fase.", isCorrect: true, feedback: "Correcto. Evapora el agua y deja atrás las sales y bacterias." },
          { id: 'c', text: "Es rápida.", isCorrect: false, feedback: "Es un proceso lento." }
        ]
      }
    ]
  }
];