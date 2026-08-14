// ============================================
// GLOSARIO DE SEMIOLOGÍA PSIQUIÁTRICA
// Archivo de Datos - 320 Conceptos
// ============================================

const CATEGORIAS = {
    1: "Fundamentos y Evaluación Clínica",
    2: "Alteraciones del Pensamiento",
    3: "Alteraciones del Afecto",
    4: "Trastornos del Lenguaje",
    5: "Alteraciones Perceptivas",
    6: "Trastornos del Comportamiento",
    7: "Alteraciones Neurológicas",
    8: "Trastornos de la Memoria",
    9: "Trastornos Específicos",
    10: "Farmacología Psiquiátrica",
    11: "Trastornos de Ansiedad y Fobias",
    12: "Mecanismos de Defensa"
};

const CONCEPTOS = [
    {
        id: 1,
        concepto: "Abulia",
        definicion: "Pérdida grave o incapacidad casi total para iniciar o continuar actividades dirigidas a un fin, caracterizada por falta de motivación y energía.",
        letra: "A",
        categoria: 2
    },
    {
        id: 2,
        concepto: "Acalculia",
        definicion: "Incapacidad adquirida para realizar cálculos matemáticos complejos, asociada a lesiones en el lóbulo parietal (área dominante).",
        letra: "A",
        categoria: 7
    },
    {
        id: 3,
        concepto: "Acatisia",
        definicion: "Sensación subjetiva de inquietud motora extrema que impele al paciente a moverse constantemente; síntoma extrapiramidal común inducido por antipsicóticos.",
        letra: "A",
        categoria: 7
    },
    {
        id: 4,
        concepto: "Acrofobia",
        definicion: "Temor irracional, angustiante e incontrolable a las alturas.",
        letra: "A",
        categoria: 11
    },
    {
        id: 5,
        concepto: "Actuación (Acting Out)",
        definicion: "Expresión directa e inconsciente de un impulso u objeto de conflicto mediante el comportamiento, sin mediación del pensamiento ni de la palabra.",
        letra: "A",
        categoria: 2
    },
    {
        id: 6,
        concepto: "Acroestesia",
        definicion: "Alteración de la sensibilidad caracterizada por dolor o sensaciones anómalas en las extremidades.",
        letra: "A",
        categoria: 1
    },
    {
        id: 7,
        concepto: "Adicción",
        definicion: "Trastorno crónico y recurrente del cerebro caracterizado por la búsqueda e ingesta compulsiva de sustancias a pesar de sus consecuencias nocivas.",
        letra: "A",
        categoria: 9
    },
    {
        id: 8,
        concepto: "Afecto",
        definicion: "Expresión externa, observable y fluctuante de la experiencia emocional interna del paciente frente a estímulos puntuales.",
        letra: "A",
        categoria: 3
    },
    {
        id: 9,
        concepto: "Afecto aplanado",
        definicion: "Ausencia o reducción drástica de cualquier signo de expresión emocional (rostro inexpresivo, voz monótona).",
        letra: "A",
        categoria: 3
    },
    {
        id: 10,
        concepto: "Afecto embotado",
        definicion: "Reducción significativa de la intensidad de la expresión emocional observable.",
        letra: "A",
        categoria: 3
    },
    {
        id: 11,
        concepto: "Afecto Inapropiado (Incongruente)",
        definicion: "Discordancia entre el contenido del discurso o la situación y la expresión emocional del paciente (ej. reír al relatar un trauma).",
        letra: "A",
        categoria: 3
    },
    {
        id: 12,
        concepto: "Afecto Labil",
        definicion: "Cambios bruscos, rápidos y desproporcionados en la expresión emocional sin un estímulo proporcional explícito.",
        letra: "A",
        categoria: 3
    },
    {
        id: 13,
        concepto: "Afecto Restringido",
        definicion: "Disminución leve en la gama e intensidad de las emociones manifestadas.",
        letra: "A",
        categoria: 3
    },
    {
        id: 14,
        concepto: "Afasia",
        definicion: "Alteración de la capacidad de comprender o producir lenguaje debida a una lesión en áreas cerebrales específicas.",
        letra: "A",
        categoria: 4
    },
    {
        id: 15,
        concepto: "Afasia de Broca",
        definicion: "Afasia expresiva con lenguaje no fluido, lento y costoso, pero con comprensión conservada de forma relativa.",
        letra: "A",
        categoria: 4
    },
    {
        id: 16,
        concepto: "Afasia de Wernicke",
        definicion: "Afasia receptiva caracterizada por discurso fluido pero carente de sentido, con neologismos y severa alteración de la comprensión.",
        letra: "A",
        categoria: 4
    },
    {
        id: 17,
        concepto: "Afonía",
        definicion: "Pérdida total de la voz debido a causas orgánicas o por conversión funcional (trastorno funcional neurológico).",
        letra: "A",
        categoria: 4
    },
    {
        id: 18,
        concepto: "Agalmatofobia",
        definicion: "Atracción o excitación sexual orientada hacia estatuas, maniquíes o muñecos.",
        letra: "A",
        categoria: 11
    },
    {
        id: 19,
        concepto: "Agitación psicomotora",
        definicion: "Estado de hiperactividad motora desorganizada, no dirigida a fines y asociada a una fuerte tensión o ansiedad interna.",
        letra: "A",
        categoria: 6
    },
    {
        id: 20,
        concepto: "Agnosia",
        definicion: "Incapacidad para reconocer e integrar estímulos sensoriales previamente conocidos, en ausencia de déficit sensorial primario.",
        letra: "A",
        categoria: 5
    },
    {
        id: 21,
        concepto: "Agorafobia",
        definicion: "Temor y evitación de lugares o situaciones de los que podría ser difícil escapar o recibir ayuda en caso de tener un ataque de pánico.",
        letra: "A",
        categoria: 11
    },
    {
        id: 22,
        concepto: "Agramatismo",
        definicion: "Alteración sintáctica en el discurso caracterizada por la omisión de elementos gramaticales (artículos, conjunciones) resultando en un lenguaje \"telegráfico\".",
        letra: "A",
        categoria: 4
    },
    {
        id: 23,
        concepto: "Agrafia",
        definicion: "Pérdida adquirida de la capacidad de producir lenguaje escrito por daño cerebral.",
        letra: "A",
        categoria: 4
    },
    {
        id: 24,
        concepto: "Ahedonia",
        definicion: "Incapacidad o reducción notable de la capacidad para experimentar placer en actividades que previamente resultaban gratificantes.",
        letra: "A",
        categoria: 1
    },
    {
        id: 25,
        concepto: "Aislamiento afectivo",
        definicion: "Mecanismo de defensa donde se separa la idea o recuerdo de su carga emocional asociada.",
        letra: "A",
        categoria: 2
    },
    {
        id: 26,
        concepto: "Alalia",
        definicion: "Incapacidad para hablar producida por una lesión cerebral focal en el desarrollo del lenguaje.",
        letra: "A",
        categoria: 4
    },
    {
        id: 27,
        concepto: "Alexia",
        definicion: "Pérdida adquirida de la capacidad para la lectura por lesión neurológica.",
        letra: "A",
        categoria: 4
    },
    {
        id: 28,
        concepto: "Alexitimia",
        definicion: "Dificultad para identificar, diferenciar y expresar verbalmente las propias emociones, así como para fantasear.",
        letra: "A",
        categoria: 1
    },
    {
        id: 29,
        concepto: "Alogia",
        definicion: "Pobreza cuantitativa y cualitativa del pensamiento manifestada mediante un discurso conciso, vacante y simplificado (síntoma negativo).",
        letra: "A",
        categoria: 2
    },
    {
        id: 30,
        concepto: "Alucinación",
        definicion: "Percepción sensorial falsa que ocurre en ausencia de un estímulo externo real que la provoque.",
        letra: "A",
        categoria: 5
    },
    {
        id: 31,
        concepto: "Alucinación Auditiva",
        definicion: "Percepción irreal de sonidos o voces; es la forma más común en trastornos del espectro esquizofrénico.",
        letra: "A",
        categoria: 5
    },
    {
        id: 32,
        concepto: "Alucinación Cenestésica (Somatico-visceral)",
        definicion: "Percepción de alteración o movimiento dentro del propio cuerpo (ej. sentir que un órgano se pudre o se mueve).",
        letra: "A",
        categoria: 5
    },
    {
        id: 33,
        concepto: "Alucinación Cinestésica (Motora)",
        definicion: "Sensación irreal de que el cuerpo o partes de él se mueven en el espacio.",
        letra: "A",
        categoria: 5
    },
    {
        id: 34,
        concepto: "Alucinación Extracampina",
        definicion: "Percepción alucinatoria que se ubica fuera del campo sensorial normal (ej. \"ver\" a alguien parado a sus espaldas).",
        letra: "A",
        categoria: 5
    },
    {
        id: 35,
        concepto: "Alucinación Gustativa",
        definicion: "Percepción irreal de sabores, con frecuencia desagradables o metálicos.",
        letra: "A",
        categoria: 5
    },
    {
        id: 36,
        concepto: "Alucinación Olfativa",
        definicion: "Percepción de olores inexistentes; comúnmente asociada a crisis del lóbulo temporal o patología orgánica.",
        letra: "A",
        categoria: 5
    },
    {
        id: 37,
        concepto: "Alucinación Táctil (HÁPTICA)",
        definicion: "Sensación irreal de toque, presión o bichos arrastrándose sobre o bajo la piel (formicación).",
        letra: "A",
        categoria: 5
    },
    {
        id: 38,
        concepto: "Alucinación Visual",
        definicion: "Percepción irreal de objetos, formas, destellos o personas en el campo visual.",
        letra: "A",
        categoria: 5
    },
    {
        id: 39,
        concepto: "Alucinosis",
        definicion: "Percepción alucinatoria en la que el paciente mantiene juicio de realidad sobre el fenómeno, reconociéndolo como irreal.",
        letra: "A",
        categoria: 5
    },
    {
        id: 40,
        concepto: "Amnesia",
        definicion: "Pérdida o deterioro significativo de la memoria para eventos o datos pasados o recientes.",
        letra: "A",
        categoria: 8
    },
    {
        id: 41,
        concepto: "Amnesia Anterógrada",
        definicion: "Incapacidad para consolidar y codificar nuevos recuerdos a partir del evento desencadenante.",
        letra: "A",
        categoria: 8
    },
    {
        id: 42,
        concepto: "Amnesia Disociativa",
        definicion: "Incapacidad para recordar información autobiográfica importante, generalmente de naturaleza traumática o estresante, no explicable por olvido ordinario.",
        letra: "A",
        categoria: 7
    },
    {
        id: 43,
        concepto: "Amnesia Lacunar",
        definicion: "Pérdida de memoria delimitada a un periodo de tiempo concreto (un \"hueco\" en la memoria).",
        letra: "A",
        categoria: 8
    },
    {
        id: 44,
        concepto: "Amnesia Retrograda",
        definicion: "Incapacidad para recuperar recuerdos acontecidos previo a una lesión o evento desencadenante.",
        letra: "A",
        categoria: 8
    },
    {
        id: 45,
        concepto: "Amnesia retrógrada diferida",
        definicion: "Pérdida de memoria que progresa gradualmente hacia el pasado con el tiempo.",
        letra: "A",
        categoria: 8
    },
    {
        id: 46,
        concepto: "Amok",
        definicion: "Síndrome cultural caracterizado por un episodio repentino de furia e hiperactividad violenta y ciega hacia personas u objetos.",
        letra: "A",
        categoria: 9
    },
    {
        id: 47,
        concepto: "Amusia",
        definicion: "Deterioro en la capacidad para percibir, reproducir o escribir música.",
        letra: "A",
        categoria: 1
    },
    {
        id: 48,
        concepto: "Anorexia Nerviosa",
        definicion: "Trastorno de la conducta alimentaria caracterizado por restricción severa de ingesta, distorsión de la imagen corporal y miedo intenso a ganar peso.",
        letra: "A",
        categoria: 9
    },
    {
        id: 49,
        concepto: "Anosognosia",
        definicion: "Falta de conciencia o negación por parte del paciente sobre sus propios déficits neurológicos o cognitivos.",
        letra: "A",
        categoria: 1
    },
    {
        id: 50,
        concepto: "Ansiedad",
        definicion: "Estado emocional caracterizado por aprehensión, tensión motora y activación neurovegetativa ante la anticipación de un peligro futuro vago o indefinido.",
        letra: "A",
        categoria: 7
    },
    {
        id: 51,
        concepto: "Antagonista Opioide",
        definicion: "Fármaco (ej. naloxona, naltrexona) que bloquea los receptores opioides, usado en sobredosis o manejo de la dependencia.",
        letra: "A",
        categoria: 10
    },
    {
        id: 52,
        concepto: "Antipsicótico Atípico (2ª Generación)",
        definicion: "Fármaco con antagonismo dopaminérgico ($D_2$) y serotoninérgico ($5HT_{2A}$), con menor riesgo de síntomas extrapiramidales.",
        letra: "A",
        categoria: 7
    },
    {
        id: 53,
        concepto: "Antipsicótico Típico (1ª Generación)",
        definicion: "Fármaco bloqueador predominante de receptores $D_2$, efectivo para síntomas positivos pero con alto riesgo extrapiramidal.",
        letra: "A",
        categoria: 7
    },
    {
        id: 54,
        concepto: "Aplanamiento Afectivo",
        definicion: "Disminución drástica en la manifestación exterior del afecto; la expresión facial permanece neutra y la prosodia plana.",
        letra: "A",
        categoria: 3
    },
    {
        id: 55,
        concepto: "Apraxia",
        definicion: "Incapacidad para realizar movimientos aprendidos y guiados por un propósito, en ausencia de parálisis o alteración sensitiva.",
        letra: "A",
        categoria: 7
    },
    {
        id: 56,
        concepto: "Aprosexia",
        definicion: "Ausencia total o abolición de la capacidad de atención.",
        letra: "A",
        categoria: 1
    },
    {
        id: 57,
        concepto: "Aprosodia",
        definicion: "Ausencia o pérdida de las variaciones normales de entonación, ritmo y acento en el lenguaje verbal.",
        letra: "A",
        categoria: 4
    },
    {
        id: 58,
        concepto: "Ataque de Pánico",
        definicion: "Aparición súbita e intensa de miedo o malestar extremo que alcanza su pico en minutos, acompañado de síntomas somáticos y cognitivos.",
        letra: "A",
        categoria: 7
    },
    {
        id: 59,
        concepto: "Ataxia",
        definicion: "Falta de coordinación voluntaria de los movimientos musculares.",
        letra: "A",
        categoria: 7
    },
    {
        id: 60,
        concepto: "Atención",
        definicion: "Función cognitiva que selecciona, focaliza y mantiene los recursos mentales sobre un estímulo específico.",
        letra: "A",
        categoria: 1
    },
    {
        id: 61,
        concepto: "Atención Dividida",
        definicion: "Capacidad de atender a más de un estímulo o tarea simultáneamente.",
        letra: "A",
        categoria: 1
    },
    {
        id: 62,
        concepto: "Atención Sostenida",
        definicion: "Capacidad de mantener el foco de atención activo durante períodos prolongados (concentración).",
        letra: "A",
        categoria: 1
    },
    {
        id: 63,
        concepto: "Autismo",
        definicion: "Alteración del neurodesarrollo caracterizada por déficits en la comunicación e interacción social, y patrones repetitivos y restringidos de conducta.",
        letra: "A",
        categoria: 3
    },
    {
        id: 64,
        concepto: "Autoscopia",
        definicion: "Experiencia perceptiva de verse a uno mismo desde una perspectiva exterior como un doble.",
        letra: "A",
        categoria: 5
    },
    {
        id: 65,
        concepto: "Avolición",
        definicion: "Reducción drástica de la capacidad para iniciar o persistir en actividades orientadas a metas (síntoma negativo clave).",
        letra: "A",
        categoria: 2
    },
    {
        id: 66,
        concepto: "Barbitúricos",
        definicion: "Clase de fármacos depresores del sistema nervioso central con alto riesgo de tolerancia, dependencia y sobredosis.",
        letra: "B",
        categoria: 10
    },
    {
        id: 67,
        concepto: "Benzodiacepinas",
        definicion: "Agonistas moduladores alostéricos positivos del receptor $GABA_A$ que producen efectos ansiolíticos, sedantes, hipnóticos y miorrelajantes.",
        letra: "B",
        categoria: 7
    },
    {
        id: 68,
        concepto: "Bibliomanía",
        definicion: "Obsesión por recolectar o poseer libros, a menudo sin llegar a leerlos.",
        letra: "B",
        categoria: 2
    },
    {
        id: 69,
        concepto: "Biofeedback",
        definicion: "Técnica psicofisiológica que permite al paciente aprender a autorregular voluntariamente funciones fisiológicas mediante monitoreo en tiempo real.",
        letra: "B",
        categoria: 1
    },
    {
        id: 70,
        concepto: "Bradilalia",
        definicion: "Lentitud anormal en la articulación y emisión de las palabras.",
        letra: "B",
        categoria: 4
    },
    {
        id: 71,
        concepto: "Bradipnea",
        definicion: "Frecuencia respiratoria anormalmente baja, frecuentemente vista en intoxicación por sedantes u opioides.",
        letra: "B",
        categoria: 7
    },
    {
        id: 72,
        concepto: "Bradipsiquia",
        definicion: "Enlentecimiento global del curso del pensamiento y de los procesos asociativos verbales.",
        letra: "B",
        categoria: 2
    },
    {
        id: 73,
        concepto: "Bulimia Nerviosa",
        definicion: "Trastorno de la conducta alimentaria caracterizado por atracones recurrentes seguidos de conductas compensatorias inapropiadas (vómito purgativo, laxantes).",
        letra: "B",
        categoria: 9
    },
    {
        id: 74,
        concepto: "Catalepsia",
        definicion: "Inmovilidad motora caracterizada por plasticidad cérea y mantenimiento rígido de posturas impuestas externamente.",
        letra: "C",
        categoria: 7
    },
    {
        id: 75,
        concepto: "Catatonia",
        definicion: "Síndrome neuropsiquiátrico caracterizado por alteraciones motoras, mutismo, negativismo, estupor o agitación no dirigida.",
        letra: "C",
        categoria: 6
    },
    {
        id: 76,
        concepto: "Catarsis",
        definicion: "Liberación emocional consciente ligada a vivencias o traumas reprimidos durante la terapia.",
        letra: "C",
        categoria: 12
    },
    {
        id: 77,
        concepto: "Cenestesia",
        definicion: "Vivencia o percepción general e indiferenciada de la existencia del propio cuerpo y de sus órganos internos.",
        letra: "C",
        categoria: 5
    },
    {
        id: 78,
        concepto: "Ciclotimia",
        definicion: "Trastorno del estado de ánimo con fluctuaciones crónicas entre síntomas hipomaníacos y depresivos breves, sin cumplir criterios de episodio mayor.",
        letra: "C",
        categoria: 3
    },
    {
        id: 79,
        concepto: "Circunstancialidad",
        definicion: "Patrón del pensamiento indirecto y demorado en el que el paciente aporta excesivos detalles irrelevantes pero finalmente logra volver a la idea central.",
        letra: "C",
        categoria: 2
    },
    {
        id: 80,
        concepto: "Cleptomanía",
        definicion: "Incapacidad recurrente para resistir el impulso de robar objetos innecesarios para uso personal o valor monetario.",
        letra: "C",
        categoria: 3
    },
    {
        id: 81,
        concepto: "Clang sociación (Asociación por resonancia)",
        definicion: "Asociación de palabras basada en su sonido o rima más que en su significado lógico.",
        letra: "C",
        categoria: 1
    },
    {
        id: 82,
        concepto: "Cobia (Fobia)",
        definicion: "Temor acusado, persistente e irracional hacia un objeto o situación específica.",
        letra: "C",
        categoria: 11
    },
    {
        id: 83,
        concepto: "Coito doloroso (Dispareunia)",
        definicion: "Dolor genital recurrente o persistente durante o después del acto sexual.",
        letra: "C",
        categoria: 1
    },
    {
        id: 84,
        concepto: "Compulsión",
        definicion: "Comportamiento ritualizado o acto mental repetitivo que la persona se siente impulsada a realizar para reducir la ansiedad provocada por una obsesión.",
        letra: "C",
        categoria: 2
    },
    {
        id: 85,
        concepto: "Conciencia",
        definicion: "Capacidad de percatarse de uno mismo, del entorno y de responder adecuadamente a los estímulos del medio.",
        letra: "C",
        categoria: 1
    },
    {
        id: 86,
        concepto: "Confabulación",
        definicion: "Fabricación de recuerdos falsos o distorsionados para rellenar lagunas amnésicas, sin la intención consciente de engañar (típico en Síndrome de Korsakoff).",
        letra: "C",
        categoria: 8
    },
    {
        id: 87,
        concepto: "Confusion",
        definicion: "Estado de alteración de la conciencia caracterizado por desorientación, fragmentación del pensamiento e incapacidad para pensar con claridad.",
        letra: "C",
        categoria: 1
    },
    {
        id: 88,
        concepto: "Consentimiento Informado",
        definicion: "Proceso ético-legal mediante el cual un paciente capaz autoriza voluntariamente una intervención médica tras comprender sus riesgos y beneficios.",
        letra: "C",
        categoria: 7
    },
    {
        id: 89,
        concepto: "Coplas (Ecolalia de rimas)",
        definicion: "Discurso caracterizado por la repetición constante de frases en forma de verso o rima sin coherencia conceptual.",
        letra: "C",
        categoria: 4
    },
    {
        id: 90,
        concepto: "Coprolalia",
        definicion: "Compulsión e emisión incontrolada de palabras o frases obscenas, vulgaridades o tabúes (frecuente en el Trastorno de Tourette).",
        letra: "C",
        categoria: 2
    },
    {
        id: 91,
        concepto: "Coprofagia",
        definicion: "Ingesta de materia fecal, observable en cuadros demenciales avanzados o psicosis severas.",
        letra: "C",
        categoria: 6
    },
    {
        id: 92,
        concepto: "Crisis de Angustia",
        definicion: "Episodio agudo de severa ansiedad acompañado de manifestaciones simpáticas somáticas intensas (palpitaciones, diaforesis, sensación de muerte inminente).",
        letra: "C",
        categoria: 7
    },
    {
        id: 93,
        concepto: "Criptomnesia",
        definicion: "Alteración de la memoria en la cual un recuerdo del pasado es experimentado como una idea o creación completamente original y nueva.",
        letra: "C",
        categoria: 2
    },
    {
        id: 94,
        concepto: "Delirio (Delirium)",
        definicion: "Síndrome confusional agudo, fluctuante, caracterizado por alteración atencional, cognitiva y del nivel de conciencia, frecuentemente de etiología médica orgánica.",
        letra: "D",
        categoria: 1
    },
    {
        id: 95,
        concepto: "Delirio de Cotard",
        definicion: "Idea delirante de nihilismo extremo donde el paciente cree firmemente estar muerto, carecer de órganos o no existir.",
        letra: "D",
        categoria: 2
    },
    {
        id: 96,
        concepto: "Delirio de Capgras",
        definicion: "Creencia delirante de que personas allegadas al paciente han sido reemplazadas por dobles o impostores idénticos.",
        letra: "D",
        categoria: 2
    },
    {
        id: 97,
        concepto: "Delirio de Fregoli",
        definicion: "Creencia delirante de que personas desconocidas son en realidad personas conocidas que han cambiado su apariencia física.",
        letra: "D",
        categoria: 2
    },
    {
        id: 98,
        concepto: "Demencia",
        definicion: "Deterioro neurocognitivo mayor adquirido, crónico y progresivo que interfiere de forma significativa con la autonomía en las actividades diarias.",
        letra: "D",
        categoria: 1
    },
    {
        id: 99,
        concepto: "Dependencia",
        definicion: "Estado de adaptación fisiológica o psicológica a una sustancia, manifestado por tolerancia y síndrome de abstinencia ante la cesación de uso.",
        letra: "D",
        categoria: 9
    },
    {
        id: 100,
        concepto: "Despersonalización",
        definicion: "Experiencia persistente o recurrente de sentirse desprendido del propio cuerpo o de los procesos mentales, como si se fuera un observador externo.",
        letra: "D",
        categoria: 1
    },
    {
        id: 101,
        concepto: "Desrealización",
        definicion: "Experiencia de percibir el entorno como irreal, distante, artificial, nebuloso o falsificado.",
        letra: "D",
        categoria: 1
    },
    {
        id: 102,
        concepto: "Desorientación",
        definicion: "Pérdida de la capacidad para ubicarse en tiempo, espacio o respecto a la propia identidad (persona).",
        letra: "D",
        categoria: 1
    },
    {
        id: 103,
        concepto: "Desorientación Alopsíquica",
        definicion: "Alteración de la orientación respecto al tiempo actual o al entorno espacial.",
        letra: "D",
        categoria: 1
    },
    {
        id: 104,
        concepto: "Desorientación Autopsíquica",
        definicion: "Pérdida del reconocimiento de la propia identidad personal o historia de vida.",
        letra: "D",
        categoria: 1
    },
    {
        id: 105,
        concepto: "Diaforesis",
        definicion: "Sudoración profusa asociada a estados de ansiedad intensa, abstinencia o hiperactividad autonómica.",
        letra: "D",
        categoria: 11
    },
    {
        id: 106,
        concepto: "Disartria",
        definicion: "Alteración motora en la articulación del lenguaje por afección del control muscular de los órganos fonatorios.",
        letra: "D",
        categoria: 4
    },
    {
        id: 107,
        concepto: "Discapacidad Intelectual",
        definicion: "Trastorno del desarrollo con déficits en el funcionamiento intelectual y conceptual, social y adaptativo práctico.",
        letra: "D",
        categoria: 7
    },
    {
        id: 108,
        concepto: "Disfagia Psicógena",
        definicion: "Dificultad o imposibilidad para deglutir no explicada por patología estructural, asociada a cuadros conversivos o ansiosos.",
        letra: "D",
        categoria: 1
    },
    {
        id: 109,
        concepto: "Disfemia",
        definicion: "Alteración en la fluidez normal y patrón del habla (tartamudez).",
        letra: "D",
        categoria: 1
    },
    {
        id: 110,
        concepto: "Disforia",
        definicion: "Estado anímico desagradable caracterizado por malestar general, irritabilidad, tristeza o desasosiego.",
        letra: "D",
        categoria: 1
    },
    {
        id: 111,
        concepto: "Disforia de Género",
        definicion: "Malestar clínicamente significativo derivado de la incongruencia entre el género experimentado por una persona y el asignado al nacer.",
        letra: "D",
        categoria: 1
    },
    {
        id: 112,
        concepto: "Disfunción Eréctil",
        definicion: "Incapacidad recurrente o persistente para obtener o mantener una erección suficiente para la actividad sexual satisfactoria.",
        letra: "D",
        categoria: 1
    },
    {
        id: 113,
        concepto: "Dislalia",
        definicion: "Trastorno en la articulación de los fonemas por mala coordinación motora sin lesión neurológica central.",
        letra: "D",
        categoria: 7
    },
    {
        id: 114,
        concepto: "Dislexia",
        definicion: "Dificultad específica del aprendizaje que afecta la precisión y fluidez en el reconocimiento de palabras y la lectura.",
        letra: "D",
        categoria: 1
    },
    {
        id: 115,
        concepto: "Dismetría",
        definicion: "Incapacidad para apreciar distancias o controlar el alcance del movimiento en el espacio.",
        letra: "D",
        categoria: 1
    },
    {
        id: 116,
        concepto: "Dismorfofobia (Trastorno Dismórfico Corporal)",
        definicion: "Preocupación excesiva e intrusiva por uno o más defectos percibidos en la apariencia física que no son observables o son mínimos para los demás.",
        letra: "D",
        categoria: 9
    },
    {
        id: 117,
        concepto: "Disnomia",
        definicion: "Dificultad para recordar o nombrar objetos comunes.",
        letra: "D",
        categoria: 1
    },
    {
        id: 118,
        concepto: "Dispareunia",
        definicion: "Dolor genital persistente que ocurre antes, durante o después de la relación sexual.",
        letra: "D",
        categoria: 1
    },
    {
        id: 119,
        concepto: "Disprosodia",
        definicion: "Alteración en el ritmo, tono o inflexión de la voz durante el habla.",
        letra: "D",
        categoria: 4
    },
    {
        id: 120,
        concepto: "Distimia (Trastorno Depresivo Persistente)",
        definicion: "Estado de ánimo depresivo crónico presente la mayor parte del día durante al menos dos años en adultos.",
        letra: "D",
        categoria: 3
    },
    {
        id: 121,
        concepto: "Distonía",
        definicion: "Contraccciones musculares involuntarias, sostenidas y dolorosas que producen posturas anómalas (común como efecto secundario antipsicótico agudo).",
        letra: "D",
        categoria: 7
    },
    {
        id: 122,
        concepto: "Duelo Patológico (Complicado)",
        definicion: "Intensificación persistente e incapacitante del dolor por la pérdida de un ser querido que no disminuye pasados los meses.",
        letra: "D",
        categoria: 1
    },
    {
        id: 123,
        concepto: "Ecolalia",
        definicion: "Repetición involuntaria, automática e inmediata de las palabras o frases expresadas por otra persona.",
        letra: "E",
        categoria: 4
    },
    {
        id: 124,
        concepto: "Ecopraxia",
        definicion: "Repetición o imitación involuntaria e idéntica de los movimientos o gestos realizados por otra persona.",
        letra: "E",
        categoria: 7
    },
    {
        id: 125,
        concepto: "Efecto Extrapiramidal",
        definicion: "Conjunto de trastornos del movimiento (acatisia, distonía, parkinsonismo, disquinesia tardía) causados por el bloqueo dopaminérgico $D_2$.",
        letra: "E",
        categoria: 7
    },
    {
        id: 126,
        concepto: "Erotomanía (Síndrome de Clérambault)",
        definicion: "Idea delirante de que una persona generalmente de estatus socioeconómico o público superior está enamorada del paciente.",
        letra: "E",
        categoria: 2
    },
    {
        id: 127,
        concepto: "Escotoma",
        definicion: "Área de pérdida de visión en el campo visual; en sentido metafórico, ceguera parcial a un conflicto psicológico.",
        letra: "E",
        categoria: 5
    },
    {
        id: 128,
        concepto: "Esquizofrenia",
        definicion: "Trastorno psiquiátrico severo caracterizado por psicosis (ideas delirantes, alucinaciones), pensamiento desorganizado y síntomas negativos persistentes.",
        letra: "E",
        categoria: 2
    },
    {
        id: 129,
        concepto: "Esquizotipia",
        definicion: "Patrón general de déficits sociales e interpersonales caracterizado por malestar agudo en relaciones íntimas, distorsiones cognitivas/perceptivas y excentricidad.",
        letra: "E",
        categoria: 1
    },
    {
        id: 130,
        concepto: "Estado de Ánimo (Humor)",
        definicion: "Tono emocional sostenido y dominante que colorea la percepción global de la vida y el mundo del individuo.",
        letra: "E",
        categoria: 3
    },
    {
        id: 131,
        concepto: "Estado Cretínico (Cretinismo)",
        definicion: "Deficiencia cognitiva y física severa producto de hipotiroidismo congénito no tratado.",
        letra: "E",
        categoria: 1
    },
    {
        id: 132,
        concepto: "Estupor",
        definicion: "Estado de falta de reactividad motora y verbal completa en el que el paciente parece dormido pero mantiene los ojos abiertos, respondiendo solo a estímulos dolorosos severos.",
        letra: "E",
        categoria: 7
    },
    {
        id: 133,
        concepto: "Estupor Catatónico",
        definicion: "Estado inmóvil, mutista y carente de respuesta a estímulos externos, propio de los cuadros catatónicos.",
        letra: "E",
        categoria: 1
    },
    {
        id: 134,
        concepto: "Euforia",
        definicion: "Elevación anómala e intensa del estado de ánimo caracterizada por sentimientos desproporcionados de bienestar, optimismo y elación.",
        letra: "E",
        categoria: 3
    },
    {
        id: 135,
        concepto: "Eutimia",
        definicion: "Estado anímico dentro del rango de la normalidad, caracterizado por estabilidad y ausencia de depresión o elación.",
        letra: "E",
        categoria: 3
    },
    {
        id: 136,
        concepto: "Examen Mental",
        definicion: "Evaluación semiológica sistemática de las funciones mentales superiores del paciente en un momento determinado.",
        letra: "E",
        categoria: 1
    },
    {
        id: 137,
        concepto: "Exhibicionismo",
        definicion: "Obtención de excitación sexual mediante la exposición de los propios genitales a personas que no lo esperan ni consienten.",
        letra: "E",
        categoria: 6
    },
    {
        id: 138,
        concepto: "Fabulación",
        definicion: "Relato de historias imaginarias contadas como reales para suplir vacíos de memoria o llamar la atención.",
        letra: "F",
        categoria: 1
    },
    {
        id: 139,
        concepto: "Falso Reconocimiento",
        definicion: "Alteración de la memoria en la que se identifica erróneamente a un desconocido como un allegado.",
        letra: "F",
        categoria: 8
    },
    {
        id: 140,
        concepto: "Fuga de Ideas",
        definicion: "Alteración del curso del pensamiento caracterizada por un flujo verbal vertiginoso, desordenado, con saltos continuos de una idea a otra por asociaciones laxas o rimas.",
        letra: "F",
        categoria: 2
    },
    {
        id: 141,
        concepto: "Fuga Disociativa",
        definicion: "Repentina e inesperada marcha del hogar o lugar de trabajo con incapacidad para recordar el pasado e incursión en una nueva identidad.",
        letra: "F",
        categoria: 8
    },
    {
        id: 142,
        concepto: "Fobia Específica",
        definicion: "Miedo desproporcionado, intenso e irracional desencadenado por objetos o situaciones concretas (animales, inyecciones, sangre).",
        letra: "F",
        categoria: 11
    },
    {
        id: 143,
        concepto: "Fobia Social (Trastorno de Ansiedad Social)",
        definicion: "Miedo o ansiedad severa ante situaciones sociales en las que la persona se expone al posible examen de los demás.",
        letra: "F",
        categoria: 9
    },
    {
        id: 144,
        concepto: "Flexibilidad Cérea",
        definicion: "Manifestación catatónica en la que el cuerpo del paciente ofrece una resistencia plástica al ser movido por el examinador, manteniendo la nueva posición como cera moldeable.",
        letra: "F",
        categoria: 7
    },
    {
        id: 145,
        concepto: "Giro Cingulado",
        definicion: "Estructura del sistema límbico crucial en el procesamiento de las emociones, regulación de la conducta ansiosa y toma de decisiones.",
        letra: "G",
        categoria: 1
    },
    {
        id: 146,
        concepto: "Glosolalia",
        definicion: "Habla articulada pero carente de significado comprensible, compuesta por palabras inventadas, a veces interpretada en contextos religiosos.",
        letra: "G",
        categoria: 7
    },
    {
        id: 147,
        concepto: "Grave (Deterioro)",
        definicion: "Disminución severa e irreversible del rendimiento de las funciones intelectuales y ejecutivas.",
        letra: "G",
        categoria: 1
    },
    {
        id: 148,
        concepto: "Afecto Plano (Hebefrenia)",
        definicion: "Término clásico para la forma de esquizofrenia dominada por afecto desorganizado, conductas pueriles e inadaptadas.",
        letra: "H",
        categoria: 3
    },
    {
        id: 149,
        concepto: "Hidrofobia",
        definicion: "Miedo irracional al agua, síntoma clásico del cuadro infeccioso por rabia o componente fóbico grave.",
        letra: "H",
        categoria: 11
    },
    {
        id: 150,
        concepto: "Hiperabulia",
        definicion: "Disminución o abolición extrema de la voluntad que paraliza la toma de decisiones.",
        letra: "H",
        categoria: 2
    },
    {
        id: 151,
        concepto: "Hiperactividad",
        definicion: "Incremento anormal y constante de la actividad motora e impulsividad, difícil de autorregular.",
        letra: "H",
        categoria: 6
    },
    {
        id: 152,
        concepto: "Hiperalgesia",
        definicion: "Sensibilidad aumentada y desproporcionada al dolor frente a estímulos nociceptivos.",
        letra: "H",
        categoria: 1
    },
    {
        id: 153,
        concepto: "Hiperbulia",
        definicion: "Aumento desproporcionado del impulso de actuar o ejecutar proyectos de forma atropellada (característico de la manía).",
        letra: "H",
        categoria: 3
    },
    {
        id: 154,
        concepto: "Hipercinesia",
        definicion: "Estado caracterizado por un exceso sostenido de actividad motora e inquietud física.",
        letra: "H",
        categoria: 7
    },
    {
        id: 155,
        concepto: "Hiperestesia",
        definicion: "Aumento anormal de la sensibilidad perceptiva táctil, auditiva o visual.",
        letra: "H",
        categoria: 5
    },
    {
        id: 156,
        concepto: "Hipergrafia",
        definicion: "Impulso compulsivo e incontrolable de escribir sin cesar.",
        letra: "H",
        categoria: 1
    },
    {
        id: 157,
        concepto: "Hipermnesia",
        definicion: "Incremento anómalo en la capacidad de memorización o recuperación de recuerdos detallados.",
        letra: "H",
        categoria: 8
    },
    {
        id: 158,
        concepto: "Hiperprosexia",
        definicion: "Focalización fija, intensa e inestable de la atención sobre múltiples estímulos cambiantes.",
        letra: "H",
        categoria: 1
    },
    {
        id: 159,
        concepto: "Hipersomnia",
        definicion: "Somnolencia excesiva e incontrolable durante el día o duración prolongada del sueño nocturno.",
        letra: "H",
        categoria: 1
    },
    {
        id: 160,
        concepto: "Hipnagógica (Alucinación)",
        definicion: "Percepción pseudoalucinatoria que ocurre durante el periodo de transición entre la vigilia y el sueño.",
        letra: "H",
        categoria: 5
    },
    {
        id: 161,
        concepto: "Hipnopómpica (Alucinación)",
        definicion: "Percepción pseudoalucinatoria que ocurre en el momento del despertar del sueño.",
        letra: "H",
        categoria: 5
    },
    {
        id: 162,
        concepto: "Hipoabulia",
        definicion: "Reducción moderada pero significativa de la iniciativa motora y motivacional.",
        letra: "H",
        categoria: 2
    },
    {
        id: 163,
        concepto: "Hipocinesia",
        definicion: "Disminución severa del movimiento voluntario y de la velocidad motora.",
        letra: "H",
        categoria: 7
    },
    {
        id: 164,
        concepto: "Hipocondría (Trastorno de Ansiedad por Enfermedad)",
        definicion: "Preocupación desmedida y persistente a sufrir una enfermedad grave no diagnosticada, basada en la interpretación errónea de sensaciones corporales.",
        letra: "H",
        categoria: 7
    },
    {
        id: 165,
        concepto: "Hipomanía",
        definicion: "Estado de ánimo anormalmente elevado, expansivo o irritable de menor intensidad que la manía, que no causa marcado deterioro social ni requiere hospitalización.",
        letra: "H",
        categoria: 3
    },
    {
        id: 166,
        concepto: "Hipoprosexia",
        definicion: "Disminución en la capacidad de atención sostenida y concentración sobre un estímulo.",
        letra: "H",
        categoria: 1
    },
    {
        id: 167,
        concepto: "Hiposomnia (Insomnio)",
        definicion: "Reducción sustancial del tiempo total de sueño o dificultad para conciliar o mantener el sueño.",
        letra: "H",
        categoria: 1
    },
    {
        id: 168,
        concepto: "Histeria (Histrionismo)",
        definicion: "Patrón histórico caracterizado por emotividad excesiva, teatralidad y búsqueda constante de atención.",
        letra: "H",
        categoria: 1
    },
    {
        id: 169,
        concepto: "Idea Delirante (Delirio)",
        definicion: "Creencia falsa fija, inamovible ante la lógica o la evidencia en contrario, no explicada por el marco cultural del paciente.",
        letra: "I",
        categoria: 2
    },
    {
        id: 170,
        concepto: "Idea Delirante Celotípica",
        definicion: "Convicción delirante e infundada de que la pareja sentimental es infiel.",
        letra: "I",
        categoria: 2
    },
    {
        id: 171,
        concepto: "Idea Delirante de Control",
        definicion: "Creencia de que los propios sentimientos, impulsos o actos están dirigidos mecánicamente por una fuerza externa.",
        letra: "I",
        categoria: 2
    },
    {
        id: 172,
        concepto: "Idea Delirante de Grandiosidad (Megalomaníaca)",
        definicion: "Convicción irreal de poseer facultades superiores, riqueza, conocimientos o poder divinos.",
        letra: "I",
        categoria: 2
    },
    {
        id: 173,
        concepto: "Idea Delirante de Persecución",
        definicion: "Creencia firme de que personas, organizaciones o fuerzas oscuras están acosando, conspirando o intentando dañar al paciente.",
        letra: "I",
        categoria: 2
    },
    {
        id: 174,
        concepto: "Idea Delirante de Referencia",
        definicion: "Creencia de que los sucesos del entorno, periódicos o gestos de desconocidos tienen un significado oculto dirigido expresamente a uno mismo.",
        letra: "I",
        categoria: 2
    },
    {
        id: 175,
        concepto: "Idea Delirante Mística",
        definicion: "Creencia delirante con contenidos de naturaleza teológica, misiones divinas o comunicación directa con deidades.",
        letra: "I",
        categoria: 2
    },
    {
        id: 176,
        concepto: "Idea Delirante Somática",
        definicion: "Creencia fija e irreal sobre el funcionamiento anormal o la deformidad del propio cuerpo.",
        letra: "I",
        categoria: 2
    },
    {
        id: 177,
        concepto: "Idea Fija",
        definicion: "Pensamiento persistente que prevalece sobre los demás pero sin la rigidez inamovible ni el carácter psicótico de la idea delirante.",
        letra: "I",
        categoria: 2
    },
    {
        id: 178,
        concepto: "Idea Obsesiva",
        definicion: "Idea, pensamiento o impulso intrusivo, recurrente y angustiante reconocida como absurda e invadiendo la conciencia involuntariamente.",
        letra: "I",
        categoria: 1
    },
    {
        id: 179,
        concepto: "Idea Overvalued (Idea Prevalente)",
        definicion: "Creencia irrazonable y sostenida con vehemencia, pero que no llega a la pérdida total del juicio de realidad observada en el delirio.",
        letra: "I",
        categoria: 2
    },
    {
        id: 180,
        concepto: "Idea Suicida",
        definicion: "Pensamientos, deseos o planes recurrentes encaminados a poner fin a la propia vida.",
        letra: "I",
        categoria: 2
    },
    {
        id: 181,
        concepto: "Ilusión",
        definicion: "Distorsión perceptiva en la cual un estímulo sensorial externo y real es deformado e interpretado erróneamente.",
        letra: "I",
        categoria: 5
    },
    {
        id: 182,
        concepto: "Impulsividad",
        definicion: "Tendencia a actuar de forma rápida, no meditada y sin considerar las consecuencias a largo plazo.",
        letra: "I",
        categoria: 6
    },
    {
        id: 183,
        concepto: "Incoherencia",
        definicion: "Discurso incomprensible debido a la pérdida de la lógica asociativa entre palabras o frases dentro de una misma oración (ensalada de palabras).",
        letra: "I",
        categoria: 4
    },
    {
        id: 184,
        concepto: "Incontinencia Afectiva",
        definicion: "Incapacidad absoluta para contener las reacciones emocionales, manifestando risa o llanto incontrolable ante mínimos estímulos.",
        letra: "I",
        categoria: 1
    },
    {
        id: 185,
        concepto: "Inhibition del Pensamiento",
        definicion: "Dificultad o lentitud extrema experimentada subjetivamente al intentar pensar o articular ideas (común en depresión grave).",
        letra: "I",
        categoria: 2
    },
    {
        id: 186,
        concepto: "Incapacidad Legal",
        definicion: "Declaración judicial que priva a una persona de la autonomía para ejercer derechos civiles por déficit psíquico o cognitivo severo.",
        letra: "I",
        categoria: 1
    },
    {
        id: 187,
        concepto: "Inseguridad Psíquica",
        definicion: "Vivencia permanente de duda, desprotección o falta de confianza en el propio criterio.",
        letra: "I",
        categoria: 1
    },
    {
        id: 188,
        concepto: "Insight (Introspección)",
        definicion: "Grado de conciencia y comprensión que posee el paciente sobre la presencia de su propia enfermedad mental y sus implicaciones.",
        letra: "I",
        categoria: 1
    },
    {
        id: 189,
        concepto: "Insomnio de Conciliación",
        definicion: "Dificultad para quedarse dormido al inicio de la noche (tarde más de 30 minutos).",
        letra: "I",
        categoria: 1
    },
    {
        id: 190,
        concepto: "Insomnio Tardío (Terminal)",
        definicion: "Despertar precoz antes de lo previsto con incapacidad para volver a conciliar el sueño (típico de la depresión mayor).",
        letra: "I",
        categoria: 3
    },
    {
        id: 191,
        concepto: "Inteligencia",
        definicion: "Capacidad global del individuo para razonar, resolver problemas abstractos, aprender de la experiencia y adaptarse al entorno.",
        letra: "I",
        categoria: 1
    },
    {
        id: 192,
        concepto: "Internamiento Involuntario",
        definicion: "Ingreso no consentido de un paciente a una unidad psiquiátrica ordenado por criterios médicos o judiciales al existir riesgo inminente para sí o para terceros.",
        letra: "I",
        categoria: 1
    },
    {
        id: 193,
        concepto: "Inversión del Sueño",
        definicion: "Alteración del ritmo circadiano donde el sujeto duerme durante el día y permanece despierto durante la noche.",
        letra: "I",
        categoria: 1
    },
    {
        id: 194,
        concepto: "Isocarboxazida",
        definicion: "Inhibidor irreversible y no selectivo de la monoaminooxidasa (IMAO) utilizado como antidepresivo de segunda línea.",
        letra: "I",
        categoria: 10
    },
    {
        id: 195,
        concepto: "Jatrogenia (Iatrogenia)",
        definicion: "Daño o efecto adverso involuntario producido en el paciente por una intervención médica o farmacológica.",
        letra: "J",
        categoria: 1
    },
    {
        id: 196,
        concepto: "Juicio",
        definicion: "Función cognitiva que permite evaluar una situación, prever sus consecuencias y seleccionar la conducta más adecuada y adaptativa.",
        letra: "J",
        categoria: 1
    },
    {
        id: 197,
        concepto: "Juicio Desviado",
        definicion: "Alteración del juicio provocada por la presencia de afectos intensos o ideas delirantes que sesgan la realidad.",
        letra: "J",
        categoria: 2
    },
    {
        id: 198,
        concepto: "Juicio Suspendido",
        definicion: "Supresión o pérdida transitoria de la capacidad de evaluación prudente por un compromiso agudo de la conciencia.",
        letra: "J",
        categoria: 1
    },
    {
        id: 199,
        concepto: "Korsakoff (Síndrome de)",
        definicion: "Trastorno amnésico crónico causado por deficiencia de tiamina ($B_1$), caracterizado por amnesia anterógrada severa, confabulación y apatía.",
        letra: "K",
        categoria: 8
    },
    {
        id: 200,
        concepto: "Labilidad Emocional",
        definicion: "Fluctuación rápida y desproporcionada del estado de ánimo entre extremos (de la risa al llanto) en periodos breves.",
        letra: "L",
        categoria: 3
    },
    {
        id: 201,
        concepto: "Laxitud de Asociaciones",
        definicion: "Pérdida de la cohesión lógica normal entre los pensamientos, pasando de un tema a otro sin vínculo claro (desagregación).",
        letra: "L",
        categoria: 2
    },
    {
        id: 202,
        concepto: "Lenguaje",
        definicion: "Sistema articulado de símbolos, sonidos o signos utilizado para comunicar pensamientos y emociones.",
        letra: "L",
        categoria: 2
    },
    {
        id: 203,
        concepto: "Lenguaje Incoherente",
        definicion: "Habla ilógica, sin sentido estructurado en las oraciones, incomprensible para el oyente.",
        letra: "L",
        categoria: 4
    },
    {
        id: 204,
        concepto: "Lenguaje Prolijo (Pedante)",
        definicion: "Discurso ampuloso, excesivamente refinado, formal y rígido.",
        letra: "L",
        categoria: 4
    },
    {
        id: 205,
        concepto: "Lipotimia",
        definicion: "Sensación de desvanecimiento inminente sin llegar a perder completamente la conciencia.",
        letra: "L",
        categoria: 1
    },
    {
        id: 206,
        concepto: "Litio (Carbonato de)",
        definicion: "Fármaco estabilizador del estado de ánimo de primera línea en el tratamiento del Trastorno Afectivo Bipolar.",
        letra: "L",
        categoria: 3
    },
    {
        id: 207,
        concepto: "Logorrea (Taquilalia)",
        definicion: "Habla ininterrumpida, acelerada y compulsiva; el paciente expresa una enorme cantidad de palabras por minuto.",
        letra: "L",
        categoria: 1
    },
    {
        id: 208,
        concepto: "Luria (Batería)",
        definicion: "Conjunto de pruebas neuropsicológicas diseñadas para evaluar las funciones ejecutivas, lenguaje y memoria.",
        letra: "L",
        categoria: 4
    },
    {
        id: 209,
        concepto: "Macropsia",
        definicion: "Distorsión perceptiva visual en la que los objetos o personas se perciben de un tamaño superior al real.",
        letra: "M",
        categoria: 5
    },
    {
        id: 210,
        concepto: "Manía",
        definicion: "Episodio anómalo y persistente caracterizado por un estado de ánimo eufórico, expansivo o irritable, hiperactividad, fuga de ideas y disminución del sueño.",
        letra: "M",
        categoria: 2
    },
    {
        id: 211,
        concepto: "Mecanismo de Defensa",
        definicion: "Estrategia psicológica inconsciente empleada para reducir la ansiedad derivada de conflictos emocionales no resueltos.",
        letra: "M",
        categoria: 11
    },
    {
        id: 212,
        concepto: "Megalomanía",
        definicion: "Fantasía o creencia delirante de poseer enorme poder, riqueza o habilidades sobrehumanas.",
        letra: "M",
        categoria: 3
    },
    {
        id: 213,
        concepto: "Memoria",
        definicion: "Función neurocognitiva que permite codificar, almacenar, consolidar y recuperar información previamente aprendida.",
        letra: "M",
        categoria: 1
    },
    {
        id: 214,
        concepto: "Memoria de Trabajo (Operativa)",
        definicion: "Sistema de almacenamiento temporal que permite mantener y manipular información activa durante breves lapsos para realizar tareas cognitivas complejas.",
        letra: "M",
        categoria: 1
    },
    {
        id: 215,
        concepto: "Memoria Declarativa (Explicita)",
        definicion: "Almacenamiento de hechos (semántica) y acontecimientos personales (episódica) que pueden evocarse conscientemente.",
        letra: "M",
        categoria: 7
    },
    {
        id: 216,
        concepto: "Memoria No Declarativa (Procedimental)",
        definicion: "Memoria implícita relacionada con habilidades motoras y hábitos aprendidos (ej. andar en bicicleta).",
        letra: "M",
        categoria: 7
    },
    {
        id: 217,
        concepto: "Micropsia",
        definicion: "Distorsión perceptiva visual en la que los objetos se perciben de menor tamaño respecto a su dimensión real.",
        letra: "M",
        categoria: 5
    },
    {
        id: 218,
        concepto: "Miosis",
        definicion: "Constricción anormal de la pupila, típica en intoxicación aguda por opioides.",
        letra: "M",
        categoria: 10
    },
    {
        id: 219,
        concepto: "Midriasis",
        definicion: "Dilatación anormal de la pupila, observable en estados de pánico, abstinencia a sedantes o intoxicación por estimulantes.",
        letra: "M",
        categoria: 10
    },
    {
        id: 220,
        concepto: "Mitomanía",
        definicion: "Tendencia patológica y compulsiva a mentir e inventar historias fantásticas, buscando la admiración de los demás.",
        letra: "M",
        categoria: 3
    },
    {
        id: 221,
        concepto: "Mutismo",
        definicion: "Ausencia total del lenguaje verbal en un individuo con preservación de las estructuras anatómicas fonatorias.",
        letra: "M",
        categoria: 4
    },
    {
        id: 222,
        concepto: "Mutismo Acinético",
        definicion: "Estado grave caracterizado por la ausencia de movimiento espontáneo y vocalización en presencia de vigilia aparente.",
        letra: "M",
        categoria: 7
    },
    {
        id: 223,
        concepto: "Narcisismo",
        definicion: "Patrón de comportamiento caracterizado por grandiosidad, necesidad desmedida de admiración y falta de empatía hacia los demás.",
        letra: "N",
        categoria: 6
    },
    {
        id: 224,
        concepto: "Necrofilia",
        definicion: "Parafilia caracterizada por la excitación o búsqueda de actividad sexual con cadáveres.",
        letra: "N",
        categoria: 1
    },
    {
        id: 225,
        concepto: "Negativismo",
        definicion: "Resistencia persistente e injustificada a seguir instrucciones o al ser movilizado; puede ser pasivo (omisión) o activo (hacer lo contrario).",
        letra: "N",
        categoria: 1
    },
    {
        id: 226,
        concepto: "Neologismo",
        definicion: "Creación de palabras completamente nuevas o asignación de significados bizarros e incomprensibles a términos existentes.",
        letra: "N",
        categoria: 4
    },
    {
        id: 227,
        concepto: "Neurobiología",
        definicion: "Estudio de la anatomía, fisiología y bioquímica del sistema nervioso en relación con la conducta y los trastornos mentales.",
        letra: "N",
        categoria: 9
    },
    {
        id: 228,
        concepto: "Neurotransmisor",
        definicion: "Sustancia química liberada por las neuronas para transmitir información a través de la sinapsis a otras células receptoras.",
        letra: "N",
        categoria: 1
    },
    {
        id: 229,
        concepto: "Nivel de Conciencia",
        definicion: "Grado de alerta y respuesta que muestra un individuo ante los estímulos del medio interno o externo.",
        letra: "N",
        categoria: 1
    },
    {
        id: 230,
        concepto: "Ninfomanía",
        definicion: "Término en desuso para denominar la hipersexualidad en la mujer.",
        letra: "N",
        categoria: 3
    },
    {
        id: 231,
        concepto: "Obsesión",
        definicion: "Pensamiento, imagen o impulso intrusivo, recurrente e incontrolable que causa intensa ansiedad o malestar.",
        letra: "O",
        categoria: 2
    },
    {
        id: 232,
        concepto: "Obnubilación",
        definicion: "Grado leve o moderado de reducción de la conciencia caracterizado por lentitud psíquica, torpeza perceptiva y somnolencia.",
        letra: "O",
        categoria: 1
    },
    {
        id: 233,
        concepto: "Oligofrenia",
        definicion: "Denominación clásica para el déficit o retardo mental primario.",
        letra: "O",
        categoria: 1
    },
    {
        id: 234,
        concepto: "Opiáceo",
        definicion: "Compuesto derivado naturalmente del opio (ej. morfina, codeína) con potentes propiedades analgésicas y alto potencial adictivo.",
        letra: "O",
        categoria: 1
    },
    {
        id: 235,
        concepto: "Orientación",
        definicion: "Función psicológica que nos permite saber quiénes somos, en qué momento exacto estamos y en qué lugar nos encontramos.",
        letra: "O",
        categoria: 1
    },
    {
        id: 236,
        concepto: "Pavor Nocturno",
        definicion: "Trastorno del sueño no REM (parasomnia) caracterizado por despertares bruscos con gritos, terror intenso y reactividad autonómica.",
        letra: "P",
        categoria: 9
    },
    {
        id: 237,
        concepto: "Palilalia",
        definicion: "Repetición compulsiva e involuntaria de una misma palabra o frase con velocidad creciente.",
        letra: "P",
        categoria: 4
    },
    {
        id: 238,
        concepto: "Parafasia",
        definicion: "Error en la articulación o selección verbal en el que se sustituyen unas palabras por otras (semántica) o fonemas por otros (fonémica).",
        letra: "P",
        categoria: 4
    },
    {
        id: 239,
        concepto: "Parafilia",
        definicion: "Patrón repetitivo de excitación sexual intensa ante objetos inanimados, sufrimiento, humillación o personas que no lo consienten.",
        letra: "P",
        categoria: 1
    },
    {
        id: 240,
        concepto: "Paragramatismo",
        definicion: "Alteración en la composición sintáctica del discurso donde los elementos se combinan de forma confusa e incorrecta.",
        letra: "P",
        categoria: 4
    },
    {
        id: 241,
        concepto: "Paramnesia",
        definicion: "Distorsión o alteración de la memoria en la que se confunden hechos fantaseados con recuerdos reales (ej. Déjà vu, Jamais vu).",
        letra: "P",
        categoria: 8
    },
    {
        id: 242,
        concepto: "Paranoia",
        definicion: "Estado caracterizado por la presencia de ideas delirantes altamente sistematizadas de persecución, celos o grandiosidad, sin deterioro global del resto del pensamiento.",
        letra: "P",
        categoria: 2
    },
    {
        id: 243,
        concepto: "Parapraxia (Acto Fallido)",
        definicion: "Error o desliz voluntario en el habla o la acción que revela un conflicto u pensamiento inconsciente.",
        letra: "P",
        categoria: 2
    },
    {
        id: 244,
        concepto: "Parestesia",
        definicion: "Sensación anormal y espontánea de hormigueo, adormecimiento o quemazón en la piel.",
        letra: "P",
        categoria: 1
    },
    {
        id: 245,
        concepto: "Parkinsonismo",
        definicion: "Síndrome extrapiramidal inducido por fármacos caracterizado por temblor de reposo, rigidez en \"rueda dentada\", bradicinesia y marcha festinante.",
        letra: "P",
        categoria: 7
    },
    {
        id: 246,
        concepto: "Pensamiento",
        definicion: "Función mental superior que permite organizar, integrar y abstraer ideas para resolver problemas y sacar conclusiones.",
        letra: "P",
        categoria: 1
    },
    {
        id: 247,
        concepto: "Pensamiento Acelerado (Taquipsiquia)",
        definicion: "Aumento anómalo en la velocidad del flujo de ideas por unidad de tiempo.",
        letra: "P",
        categoria: 2
    },
    {
        id: 248,
        concepto: "Pensamiento Autista (Derreal)",
        definicion: "Pensamiento dominado por fantasías y deseos internos, desconectado de la realidad lógica exterior.",
        letra: "P",
        categoria: 2
    },
    {
        id: 249,
        concepto: "Pensamiento Concreto",
        definicion: "Incapacidad para procesar la abstracción, metáforas o refranes; interpretación literal del entorno y el lenguaje.",
        letra: "P",
        categoria: 2
    },
    {
        id: 250,
        concepto: "Pensamiento Incoherente",
        definicion: "Flujo del pensamiento fragmentado, sin lógica o nexo asociativo entre frases, imposible de comprender.",
        letra: "P",
        categoria: 2
    },
    {
        id: 251,
        concepto: "Pensamiento Ininhibido",
        definicion: "Fluidez verbal y mental sin trabas ni censura, común en la manía.",
        letra: "P",
        categoria: 2
    },
    {
        id: 252,
        concepto: "Pensamiento Mágico",
        definicion: "Creencia de que los propios pensamientos, palabras o acciones tienen el poder de provocar o prevenir eventos externos sin conexión causal física.",
        letra: "P",
        categoria: 2
    },
    {
        id: 253,
        concepto: "Pensamiento Obsesivo",
        definicion: "Pensamiento intrusivo y constante que el individuo no puede apartar de su mente a pesar de reconocerlo como irracional.",
        letra: "P",
        categoria: 2
    },
    {
        id: 254,
        concepto: "Pensamiento Tangencial",
        definicion: "Patrón en el que el paciente responde a una pregunta desviándose del tema principal hacia ideas secundarias sin responder jamás a la cuestión inicial.",
        letra: "P",
        categoria: 2
    },
    {
        id: 255,
        concepto: "Percepción",
        definicion: "Proceso cognitivo de selección, integración e interpretación de las sensaciones captadas por los órganos de los sentidos.",
        letra: "P",
        categoria: 5
    },
    {
        id: 256,
        concepto: "Perseveración",
        definicion: "Repetición persistente e inadecuada de una misma respuesta, palabra o idea frente a preguntas o estímulos nuevos.",
        letra: "P",
        categoria: 2
    },
    {
        id: 257,
        concepto: "Personalidad",
        definicion: "Patrón arraigado y constante de pensamientos, sentimientos, percepciones y conductas que caracterizan la adaptación del sujeto.",
        letra: "P",
        categoria: 2
    },
    {
        id: 258,
        concepto: "Pica",
        definicion: "Trastorno de la conducta alimentaria consistente en la ingesta compulsiva de sustancias no nutritivas ni comestibles (tierra, jabón, hielo).",
        letra: "P",
        categoria: 9
    },
    {
        id: 259,
        concepto: "Piromanía",
        definicion: "Incapacidad recurrente para resistir el impulso de iniciar incendios de forma deliberada sin motivación económica ni venganza.",
        letra: "P",
        categoria: 3
    },
    {
        id: 260,
        concepto: "Polidipsia Psicógena",
        definicion: "Ingesta excesiva y compulsiva de agua sin causa fisiológica clara, vista en psicosis crónica.",
        letra: "P",
        categoria: 1
    },
    {
        id: 261,
        concepto: "Potomanía",
        definicion: "Necesidad imperiosa e incontrolable de beber grandes volúmenes de líquidos.",
        letra: "P",
        categoria: 3
    },
    {
        id: 262,
        concepto: "Praxia",
        definicion: "Capacidad aprendida para ejecutar secuencias motoras intencionadas y coordinadas.",
        letra: "P",
        categoria: 7
    },
    {
        id: 263,
        concepto: "Pérdida de Capacidad Jurídica",
        definicion: "Restricción dictada por un juez a una persona con alteración psíquica severa para proteger su patrimonio o integridad.",
        letra: "P",
        categoria: 1
    },
    {
        id: 264,
        concepto: "Proyección",
        definicion: "Mecanismo de defensa inconsciente por el cual se atribuyen a otros los impulsos, deseos o defectos inaceptables de uno mismo.",
        letra: "P",
        categoria: 12
    },
    {
        id: 265,
        concepto: "Pseudologia Fantástica",
        definicion: "Relato ficticio, detallado y desproporcionado que el sujeto llega a creerse transitoriamente, utilizado para mejorar la propia imagen.",
        letra: "P",
        categoria: 7
    },
    {
        id: 266,
        concepto: "Pseudodiferenciación",
        definicion: "Apariencia superficial de comprensión o empatía sin un verdadero procesamiento afectivo subyacente.",
        letra: "P",
        categoria: 1
    },
    {
        id: 267,
        concepto: "Pseudohalucinación",
        definicion: "Percepción irreal que ocurre en el espacio interno (dentro de la cabeza) manteniendo el sujeto la dudosa certeza de su realidad exterior.",
        letra: "P",
        categoria: 5
    },
    {
        id: 268,
        concepto: "Psicocinesia",
        definicion: "Creencia mágica de que la mente puede mover o alterar objetos físicos a distancia.",
        letra: "P",
        categoria: 1
    },
    {
        id: 269,
        concepto: "Psicopatía (Trastorno de la Personalidad Antisocial)",
        definicion: "Patrón de desprecio y violación recurrente de los derechos de los demás, impulsividad, ausencia de culpa y manipulación.",
        letra: "P",
        categoria: 6
    },
    {
        id: 270,
        concepto: "Psicoterapia",
        definicion: "Tratamiento basado en la comunicación y en técnicas psicológicas validadas para modificar pensamientos, conductas y aliviar el sufrimiento emocional.",
        letra: "P",
        categoria: 2
    },
    {
        id: 271,
        concepto: "Querulancia",
        definicion: "Tendencia enfermiza a sentirse agraviado continuamente y presentar quejas, demandas o litigios judiciales infundados.",
        letra: "Q",
        categoria: 1
    },
    {
        id: 272,
        concepto: "Racionalización",
        definicion: "Mecanismo de defensa que busca justificar con explicaciones lógicas o aceptables conductas o deseos inaceptables.",
        letra: "R",
        categoria: 12
    },
    {
        id: 273,
        concepto: "Afecto Aplanado (Encartes)",
        definicion: "Reducción de la expresión de afecto con una postura rígida o ausente de lenguaje corporal.",
        letra: "R",
        categoria: 3
    },
    {
        id: 274,
        concepto: "Reacción Conversiva",
        definicion: "Transformación inconsciente de un conflicto psicológico en un síntoma neurológico somático funcional (ceguera, parálisis).",
        letra: "R",
        categoria: 7
    },
    {
        id: 275,
        concepto: "Regresión",
        definicion: "Retorno a patrones de comportamiento o etapas del desarrollo psíquico anteriores frente a situaciones de intenso estrés.",
        letra: "R",
        categoria: 6
    },
    {
        id: 276,
        concepto: "Represión",
        definicion: "Mecanismo de defensa que expulsa voluntariamente de la conciencia los recuerdos, deseos o impulsos traumáticos.",
        letra: "R",
        categoria: 1
    },
    {
        id: 277,
        concepto: "Resonancia (Clang)",
        definicion: "Asociación rápida de palabras basada en su rima o similitud sonora en lugar de su significado lógico.",
        letra: "R",
        categoria: 1
    },
    {
        id: 278,
        concepto: "Rumiación",
        definicion: "Preocupación y focalización excesiva, repetitiva y pasiva sobre las causas y consecuencias de los propios síntomas o problemas.",
        letra: "R",
        categoria: 1
    },
    {
        id: 279,
        concepto: "Sadismo",
        definicion: "Obtención de excitación sexual al infligir dolor físico o humillación psicológica a otra persona.",
        letra: "S",
        categoria: 1
    },
    {
        id: 280,
        concepto: "Sensopercepción",
        definicion: "Proceso unificado mediante el cual los órganos sensoriales captan los estímulos y el cerebro los interpreta en forma de experiencias complejas.",
        letra: "S",
        categoria: 5
    },
    {
        id: 281,
        concepto: "Signo",
        definicion: "Manifestación objetiva y cuantificable de una enfermedad o trastorno mental que es detectable por el examinador durante la evaluación.",
        letra: "S",
        categoria: 1
    },
    {
        id: 282,
        concepto: "Simulación",
        definicion: "Producción deliberada y consciente de síntomas físicos o psicológicos falsos motivada por incentivos externos (económicos, evitación de cárcel).",
        letra: "S",
        categoria: 1
    },
    {
        id: 283,
        concepto: "Sinestesia",
        definicion: "Experiencia perceptiva cruzada en la que la estimulación de una vía sensorial evoca automáticamente una sensación en otra vía distinta (ej. \"escuchar colores\").",
        letra: "S",
        categoria: 7
    },
    {
        id: 284,
        concepto: "Síndrome",
        definicion: "Conjunto de signos y síntomas que se presentan juntos en un patrón reconocible y sugieren una patología determinada.",
        letra: "S",
        categoria: 9
    },
    {
        id: 285,
        concepto: "Síndrome de Abstinencia",
        definicion: "Conjunto de síntomas físicos y psíquicos angustiantes que ocurren tras la cesación abrupta o reducción del consumo de una sustancia adictiva.",
        letra: "S",
        categoria: 9
    },
    {
        id: 286,
        concepto: "Síndrome de Ekbom (Delirio de Parasitosis)",
        definicion: "Idea delirante fija de que el propio cuerpo está infestado por insectos, parásitos o gusanos que caminan bajo la piel.",
        letra: "S",
        categoria: 2
    },
    {
        id: 287,
        concepto: "Síndrome de Ganser",
        definicion: "Respuestas aproximadas o absurdas a preguntas sencillas (\"pararrespuestas\"), acompañadas de amnesia y estupor, de origen conversivo o por simulación.",
        letra: "S",
        categoria: 8
    },
    {
        id: 288,
        concepto: "Síndrome de Münchhausen",
        definicion: "Producción intencionada de síntomas físicos o psíquicos en uno mismo para asumir el rol de enfermo y recibir atención médica.",
        letra: "S",
        categoria: 1
    },
    {
        id: 289,
        concepto: "Síndrome de Münchhausen por Poderes",
        definicion: "Falsificación o inducción intencionada de enfermedad en un tercero (generalmente hijos) por parte del cuidador.",
        letra: "S",
        categoria: 9
    },
    {
        id: 290,
        concepto: "Síndrome Neuroléptico Maligno",
        definicion: "Emergencia psiquiátrica idiosincrásica producida por antipsicóticos; cursa con hipertermia, rigidez muscular severa, inestabilidad autonómica y alteración de la conciencia.",
        letra: "S",
        categoria: 1
    },
    {
        id: 291,
        concepto: "Síntoma",
        definicion: "Vivencia subjetiva patológica relatada por el paciente que no siempre es directamente observable por el examinador.",
        letra: "S",
        categoria: 1
    },
    {
        id: 292,
        concepto: "Somatización",
        definicion: "Tendencia a experimentar y expresar el malestar psicológico en forma de síntomas somáticos físicos no explicables orgánicamente.",
        letra: "S",
        categoria: 7
    },
    {
        id: 293,
        concepto: "Soliloquio",
        definicion: "Discurso manifestado en voz alta por el paciente estando solo, habitualmente como respuesta a alucinaciones auditivas presentes.",
        letra: "S",
        categoria: 4
    },
    {
        id: 294,
        concepto: "Somatico-visceral",
        definicion: "Referido a sensaciones que se originan en los órganos internos del cuerpo.",
        letra: "S",
        categoria: 7
    },
    {
        id: 295,
        concepto: "Somnolencia",
        definicion: "Estado de pesadez e inclinación involuntaria al sueño con preservación parcial de la capacidad de respuesta a estímulos verbales.",
        letra: "S",
        categoria: 1
    },
    {
        id: 296,
        concepto: "Susto (Síndrome Cultural)",
        definicion: "Entidad nosológica folclórica en Latinoamérica asociada a un evento aterrador que produce \"separación del alma\" manifestada por ansiedad, depresión y síntomas vagos.",
        letra: "S",
        categoria: 3
    },
    {
        id: 297,
        concepto: "Tabaquismo",
        definicion: "Adicción crónica a la nicotina contenida en el tabaco, con severa dependencia física y psicológica.",
        letra: "T",
        categoria: 1
    },
    {
        id: 298,
        concepto: "Taquicardia",
        definicion: "Incremento de la frecuencia cardíaca, signo autonómico frecuente en trastornos de ansiedad y abstinencias.",
        letra: "T",
        categoria: 9
    },
    {
        id: 299,
        concepto: "Taquilalia",
        definicion: "Discurso sumamente rápido y acelerado en la producción verbal.",
        letra: "T",
        categoria: 4
    },
    {
        id: 300,
        concepto: "Taquipsiquia",
        definicion: "Aceleración anormal del curso asociativo del pensamiento.",
        letra: "T",
        categoria: 2
    },
    {
        id: 301,
        concepto: "TDAH (Trastorno por Deficiencia de Atención e Hiperactividad)",
        definicion: "Trastorno del neurodesarrollo caracterizado por inatención sostenida, impulsividad e hiperactividad motora no adaptativa.",
        letra: "T",
        categoria: 1
    },
    {
        id: 302,
        concepto: "Tolerancia",
        definicion: "Necesidad de incrementar progresivamente la dosis de una sustancia para lograr el efecto deseado alcanzado inicialmente.",
        letra: "T",
        categoria: 1
    },
    {
        id: 303,
        concepto: "TOC (Trastorno Obsesivo-Compulsivo)",
        definicion: "Trastorno caracterizado por la presencia de obsesiones intrusivas recurrentes y compulsiones ritualizadas destinadas a mitigar la ansiedad.",
        letra: "T",
        categoria: 9
    },
    {
        id: 304,
        concepto: "TOC de Aseo",
        definicion: "Compulsión caracterizada por lavados repetitivos e intensos provocados por el miedo obsesivo a la contaminación o gérmenes.",
        letra: "T",
        categoria: 2
    },
    {
        id: 305,
        concepto: "Trance",
        definicion: "Estado de alteración transitoria de la conciencia con reducción de la respuesta al entorno y focalización estricta de la atención.",
        letra: "T",
        categoria: 1
    },
    {
        id: 306,
        concepto: "Trastorno Bipolar Tipo I",
        definicion: "Trastorno del ánimo caracterizado por la presencia de al menos un episodio maníaco completo, habitualmente alternado con episodios depresivos mayores.",
        letra: "T",
        categoria: 3
    },
    {
        id: 307,
        concepto: "Trastorno Bipolar Tipo II",
        definicion: "Trastorno del ánimo caracterizado por al menos un episodio hipomaníaco y un episodio depresivo mayor, sin antecedentes de manía pura.",
        letra: "T",
        categoria: 3
    },
    {
        id: 308,
        concepto: "Trastorno Conversivo",
        definicion: "Presencia de alteración neurológica motora o sensitiva involuntaria que no encaja con ninguna anatomía o patología orgánica conocida.",
        letra: "T",
        categoria: 7
    },
    {
        id: 309,
        concepto: "Trastorno de Ansiedad Generalizada (TAG)",
        definicion: "Ansiedad y preocupación excesiva, persistente e incontrolable sobre múltiples acontecimientos diarios durante al menos 6 meses.",
        letra: "T",
        categoria: 9
    },
    {
        id: 310,
        concepto: "Trastorno de Estres Postraumático (TEPT)",
        definicion: "Cuadro desencadenado por la exposición a un evento traumático amenazante, caracterizado por reexperimentación (flashbacks), evitación, embotamiento y somatización.",
        letra: "T",
        categoria: 7
    },
    {
        id: 311,
        concepto: "Trastorno de la Personalidad Borderline (Límite)",
        definicion: "Patrón dominante de inestabilidad en las relaciones interpersonales, la autoimagen, los afectos y una marcada impulsividad.",
        letra: "T",
        categoria: 3
    },
    {
        id: 312,
        concepto: "Trastorno Delirante Crónico",
        definicion: "Presencia de una o más ideas delirantes no estrambóticas bien sistematizadas durante al menos un mes, en ausencia de otros síntomas esquizofrénicos primarios.",
        letra: "T",
        categoria: 2
    },
    {
        id: 313,
        concepto: "Trastorno Facticio",
        definicion: "Falsificación deliberada de signos físicos o psicológicos con el único fin motivacional de asumir el papel de enfermo.",
        letra: "T",
        categoria: 7
    },
    {
        id: 314,
        concepto: "Trastorno Psicótico Breve",
        definicion: "Alteración psicótica aguda que dura más de un día pero menos de un mes, con retorno completo al nivel de funcionamiento previo.",
        letra: "T",
        categoria: 7
    },
    {
        id: 315,
        concepto: "Tricotilomanía",
        definicion: "Impulso recurrente e incontrolable de arrancarse el propio cabello o vello corporal, provocando alopecias visibles.",
        letra: "T",
        categoria: 3
    },
    {
        id: 316,
        concepto: "Vaguedad del Pensamiento",
        definicion: "Discurso impreciso, ambiguo y poco claro que no logra concretar una idea definida.",
        letra: "V",
        categoria: 2
    },
    {
        id: 317,
        concepto: "Verbigeración",
        definicion: "Repetición continua, monótona, mecánica e incesante de las mismas palabras o frases sin sentido contextual.",
        letra: "V",
        categoria: 7
    },
    {
        id: 318,
        concepto: "Voz Interior",
        definicion: "Percepción normal de un diálogo reflexivo y propio que acontece únicamente en la mente del individuo sin atribuirse a agentes externos.",
        letra: "V",
        categoria: 5
    },
    {
        id: 319,
        concepto: "Voyerismo",
        definicion: "Obtención de excitación sexual al observar a personas desprevenidas mientras se desnudan, están desnudas o realizan actividades sexuales.",
        letra: "V",
        categoria: 1
    },
    {
        id: 320,
        concepto: "Zoofilia",
        definicion: "Parafilia caracterizada por el deseo o la realización de actos sexuales con animales.",
        letra: "Z",
        categoria: 1
    },
];

console.log(`✓ Datos cargados: ${CONCEPTOS.length} conceptos`);
