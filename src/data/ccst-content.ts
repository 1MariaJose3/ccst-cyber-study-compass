export type DomainLevel = "Fundamentos" | "Intermedio" | "Avanzado";

export interface StudyDomain {
  id: number;
  code: string;
  title: string;
  summary: string;
  level: DomainLevel;
  initialProgress: number;
  examWeight: string;
}

export interface ExamQuestion {
  id: string;
  domainId: number;
  domainTitle: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface StudyResource {
  label: string;
  description: string;
  href: string;
}

export type PracticeFilterId =
  | "todos"
  | "redes"
  | "endpoints"
  | "vulnerabilidades"
  | "incidentes";

export interface PracticeFilter {
  id: PracticeFilterId;
  label: string;
  /** null means the filter keeps every domain. */
  domainIds: number[] | null;
}

export const STUDY_DOMAINS: StudyDomain[] = [
  { id: 1, code: "01", title: "Principios de Seguridad Esenciales", summary: "Tríada CIA, gestión de identidades, autenticación multifactor, cifrado básico y políticas de acceso.", level: "Fundamentos", initialProgress: 65, examWeight: "20%" },
  { id: 2, code: "02", title: "Seguridad Básica de Redes", summary: "Arquitectura de redes seguras, firewalls, VPN, segmentación VLAN y protocolos cifrados.", level: "Intermedio", initialProgress: 45, examWeight: "22%" },
  { id: 3, code: "03", title: "Conceptos de Seguridad de Endpoints", summary: "Endurecimiento de sistemas, gestión de parches, protección antimalware y control de dispositivos.", level: "Intermedio", initialProgress: 35, examWeight: "18%" },
  { id: 4, code: "04", title: "Evaluación de Vulnerabilidades y Gestión de Riesgos", summary: "Escaneo de vulnerabilidades, puntuación CVSS, análisis de riesgos y planes de mitigación.", level: "Avanzado", initialProgress: 25, examWeight: "20%" },
  { id: 5, code: "05", title: "Manejo de Incidentes", summary: "Ciclo de respuesta ante incidentes, análisis de registros, contención y recuperación forense.", level: "Avanzado", initialProgress: 15, examWeight: "20%" },
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: "q-domain-1",
    domainId: 1,
    domainTitle: "1. Principios de Seguridad Esenciales",
    prompt:
      "Una empresa implementa hash SHA-256 para comprobar que los archivos descargados por los técnicos no han sido alterados durante la transmisión. ¿Qué pilar de la tríada CIA protege directamente este control?",
    options: [
      "Confidencialidad",
      "Integridad",
      "Disponibilidad",
      "No repudio",
    ],
    correctIndex: 1,
    explanation:
      "La integridad garantiza que los datos no hayan sido modificados sin autorización. Los valores hash criptográficos como SHA-256 permiten detectar cualquier alteración en un archivo.",
  },
  {
    id: "q-domain-1-b",
    domainId: 1,
    domainTitle: "1. Principios de Seguridad Esenciales",
    prompt:
      "Un técnico debe autenticarse en el portal de nómina introduciendo su contraseña y un código de seis dígitos que genera una aplicación en su teléfono. ¿Qué tipo de factor de autenticación aporta la aplicación móvil?",
    options: [
      "Algo que eres (factor biométrico)",
      "Algo que sabes (factor de conocimiento)",
      "Algo que tienes (factor de posesión)",
      "Algo que haces (factor conductual)",
    ],
    correctIndex: 2,
    explanation:
      "Un token o aplicación que genera códigos es un factor de posesión: depende de un dispositivo que el usuario lleva consigo. Combinado con la contraseña, forma autenticación multifactor.",
  },
  {
    id: "q-domain-1-c",
    domainId: 1,
    domainTitle: "1. Principios de Seguridad Esenciales",
    prompt:
      "El equipo de soporte debe cifrar un archivo antes de enviarlo por correo y quiere usar un algoritmo simétrico, es decir, una única clave compartida para cifrar y descifrar. ¿Qué algoritmo cumple ese requisito?",
    options: [
      "RSA-2048",
      "AES-256",
      "Curva elíptica ECC",
      "Intercambio Diffie-Hellman",
    ],
    correctIndex: 1,
    explanation:
      "AES es un cifrado simétrico: la misma clave se usa para cifrar y descifrar. RSA, ECC y Diffie-Hellman pertenecen a la criptografía asimétrica, que trabaja con pares de clave pública y privada.",
  },
  {
    id: "q-domain-2",
    domainId: 2,
    domainTitle: "2. Seguridad Básica de Redes",
    prompt:
      "Un administrador necesita conectarse de forma remota y cifrada a la línea de comandos de un switch Cisco. ¿Qué protocolo y puerto estándar debe habilitar en lugar de Telnet?",
    options: [
      "SSH en el puerto TCP 22",
      "SNMPv1 en el puerto UDP 161",
      "FTP en el puerto TCP 21",
      "HTTP en el puerto TCP 80",
    ],
    correctIndex: 0,
    explanation:
      "SSH (Secure Shell) utiliza cifrado de extremo a extremo sobre el puerto TCP 22, protegiendo credenciales y comandos frente a escuchas en la red, a diferencia de Telnet que viaja en texto plano.",
  },
  {
    id: "q-domain-2-b",
    domainId: 2,
    domainTitle: "2. Seguridad Básica de Redes",
    prompt:
      "La empresa quiere aislar el tráfico de los invitados del tráfico corporativo utilizando la misma infraestructura física de conmutadores. ¿Qué tecnología de red lo consigue?",
    options: [
      "Aumentar el ancho de banda del enlace troncal",
      "Instalar un switch adicional en cada piso",
      "Segmentar la red con VLANs",
      "Desactivar el servidor DHCP del router",
    ],
    correctIndex: 2,
    explanation:
      "Las VLANs dividen una red física en dominios de broadcast lógicos independientes, de modo que el tráfico de invitados queda aislado del corporativo sin cables ni equipos extra.",
  },
  {
    id: "q-domain-2-c",
    domainId: 2,
    domainTitle: "2. Seguridad Básica de Redes",
    prompt:
      "El equipo de seguridad necesita un filtro que recuerde las conexiones ya establecidas y permita regresar únicamente el tráfico que corresponde a una sesión iniciada legítimamente. ¿Qué tipo de firewall debe configurar?",
    options: [
      "Firewall con inspección de estado (stateful)",
      "Firewall de filtrado estático de puertos",
      "Switch con puertos en modo acceso",
      "Punto de acceso inalámbrico abierto",
    ],
    correctIndex: 0,
    explanation:
      "Un firewall stateful mantiene una tabla de conexiones activas y solo deja pasar el tráfico de retorno que coincide con una sesión legítima, algo que el filtrado estático de puertos no puede hacer.",
  },
  {
    id: "q-domain-3",
    domainId: 3,
    domainTitle: "3. Conceptos de Seguridad de Endpoints",
    prompt:
      "¿Cuál es la medida más efectiva para impedir el acceso a los datos confidenciales almacenados en una laptop corporativa en caso de robo físico del equipo?",
    options: [
      "Ocultar las carpetas del escritorio del usuario",
      "Desactivar el salvapantallas automático",
      "Habilitar el cifrado de disco completo (FDE)",
      "Instalar un bloqueador de anuncios en el navegador",
    ],
    correctIndex: 2,
    explanation:
      "El cifrado de disco completo (como BitLocker o FileVault) protege todo el volumen de almacenamiento, impidiendo leer los archivos incluso si el atacante extrae la unidad del equipo.",
  },
  {
    id: "q-domain-3-b",
    domainId: 3,
    domainTitle: "3. Conceptos de Seguridad de Endpoints",
    prompt:
      "Un usuario conecta una memoria USB personal en un equipo del área financiera y propaga un malware. ¿Qué control de endpoints debió aplicarse previamente para evitarlo?",
    options: [
      "Aumentar la memoria RAM del equipo",
      "Bloquear los dispositivos extraíbles mediante una política del endpoint",
      "Cambiar el navegador predeterminado del usuario",
      "Desactivar las actualizaciones automáticas del sistema",
    ],
    correctIndex: 1,
    explanation:
      "El control de dispositivos extraíbles restringe o bloquea el uso de memorias USB por política, cerrando una de las vías de infección más comunes en los endpoints corporativos.",
  },
  {
    id: "q-domain-3-c",
    domainId: 3,
    domainTitle: "3. Conceptos de Seguridad de Endpoints",
    prompt:
      "¿Qué práctica de gestión de endpoints reduce de forma más directa la exposición de los equipos a exploits que ya circulan en internet?",
    options: [
      "Aplicar de forma periódica las actualizaciones de seguridad del sistema y las aplicaciones",
      "Cambiar el fondo de escritorio corporativo cada mes",
      "Desactivar el firewall local de cada equipo",
      "Almacenar las copias de seguridad en el mismo disco del equipo",
    ],
    correctIndex: 0,
    explanation:
      "La gestión de parches cierra las vulnerabilidades que los exploits aprovechan. Un equipo sin actualizaciones queda expuesto incluso si el resto de los controles está bien configurado.",
  },
  {
    id: "q-domain-4",
    domainId: 4,
    domainTitle: "4. Evaluación de Vulnerabilidades y Gestión de Riesgos",
    prompt:
      "Tras evaluar una vulnerabilidad en un servidor heredado, la dirección decide contratar una póliza de ciberseguro para cubrir posibles pérdidas financieras. ¿Qué estrategia de tratamiento del riesgo está aplicando?",
    options: [
      "Mitigación del riesgo",
      "Eliminación del riesgo",
      "Aceptación del riesgo",
      "Transferencia del riesgo",
    ],
    correctIndex: 3,
    explanation:
      "Transferir el riesgo consiste en trasladar parte del impacto financiero o operativo a un tercero, como una aseguradora o un proveedor gestionado.",
  },
  {
    id: "q-domain-4-b",
    domainId: 4,
    domainTitle: "4. Evaluación de Vulnerabilidades y Gestión de Riesgos",
    prompt:
      "El escaneo de vulnerabilidades reporta un fallo con puntuación CVSS 9.8 en un servidor expuesto a internet. ¿Cómo debe interpretarse ese resultado?",
    options: [
      "Es un falso positivo: las puntuaciones altas nunca requieren acción",
      "Indica criticidad extrema y debe priorizarse su remediación",
      "Solo afecta a equipos que están apagados durante el escaneo",
      "Significa que el 9.8% del disco está cifrado",
    ],
    correctIndex: 1,
    explanation:
      "CVSS 9.0-10.0 es el rango crítico. Un 9.8 señala un fallo fácil de explotar con impacto alto, por lo que debe encabezar la cola de remediación.",
  },
  {
    id: "q-domain-4-c",
    domainId: 4,
    domainTitle: "4. Evaluación de Vulnerabilidades y Gestión de Riesgos",
    prompt:
      "No existe parche disponible para una vulnerabilidad detectada en un servidor heredado. ¿Qué medida compensatoria es la más adecuada mientras el equipo se retira del entorno?",
    options: [
      "Reiniciar el servidor cada mañana para borrar la vulnerabilidad",
      "Publicar el servidor en una zona DMZ accesible desde internet",
      "Aislarlo en una VLAN restringida, endurecerlo y monitorizar su tráfico",
      "Ignorar el hallazgo porque el fabricante ya no ofrece soporte",
    ],
    correctIndex: 2,
    explanation:
      "Cuando no hay parche, se aplica una medida compensatoria: segmentar el sistema, reducir su superficie de ataque y vigilarlo, hasta que pueda ser retirado o sustituido.",
  },
  {
    id: "q-domain-5",
    domainId: 5,
    domainTitle: "5. Manejo de Incidentes",
    prompt:
      "El equipo de soporte detecta una estación de trabajo infectada con ransomware intentando propagarse por la red local. ¿Cuál debe ser la primera acción inmediata en la fase de contención?",
    options: [
      "Aislar el equipo de la red sin apagarlo bruscamente para preservar evidencia",
      "Formatear el disco inmediatamente antes de revisar los registros",
      "Enviar un correo masivo solicitando cambiar las contraseñas al final de la semana",
      "Desinstalar el antivirus para evitar falsos positivos en el escaneo",
    ],
    correctIndex: 0,
    explanation:
      "La contención busca frenar la propagación de inmediato aislando el host afectado de la red, preservando al mismo tiempo la memoria volátil y evidencias para el análisis posterior.",
  },
  {
    id: "q-domain-5-b",
    domainId: 5,
    domainTitle: "5. Manejo de Incidentes",
    prompt:
      "Durante la fase de detección y análisis de un incidente, ¿qué registro del sistema operativo debe revisar el técnico para identificar intentos de inicio de sesión fallidos?",
    options: [
      "La carpeta de descargas del usuario",
      "El registro de seguridad y auditoría del sistema",
      "El historial de la cola de impresión",
      "La caché del navegador web",
    ],
    correctIndex: 1,
    explanation:
      "El registro de seguridad guarda los eventos de autenticación, incluidos los inicios de sesión fallidos, y es la fuente principal para detectar accesos forzados en un endpoint.",
  },
  {
    id: "q-domain-5-c",
    domainId: 5,
    domainTitle: "5. Manejo de Incidentes",
    prompt:
      "Un incidente de ransomware ya fue contenido y el equipo afectado permanece aislado. ¿Qué fase del ciclo de respuesta corresponde ejecutar a continuación?",
    options: [
      "Preparación y elaboración del plan de respuesta",
      "Erradicación de la amenaza y recuperación de los sistemas",
      "Cierre del caso sin analizar los registros del ataque",
      "Compra de nuevo hardware para toda la organización",
    ],
    correctIndex: 1,
    explanation:
      "Tras la contención vienen la erradicación (eliminar la causa raíz) y la recuperación (restaurar servicios desde copias limpias). La preparación es la fase previa y las lecciones aprendidas cierran el ciclo.",
  },
];

export const PRACTICE_FILTERS: PracticeFilter[] = [
  { id: "todos", label: "Todos", domainIds: null },
  { id: "redes", label: "Redes", domainIds: [2] },
  { id: "endpoints", label: "Endpoints", domainIds: [3] },
  { id: "vulnerabilidades", label: "Vulnerabilidades", domainIds: [4] },
  { id: "incidentes", label: "Incidentes", domainIds: [5] },
];

const ACCENTS = /[\u0300-\u036f]/g;

function normalizeText(value: string): string {
  return value.normalize("NFD").replace(ACCENTS, "").toLowerCase();
}

export function filterQuestions(
  questions: readonly ExamQuestion[],
  { query, filterId }: { query: string; filterId: PracticeFilterId },
): ExamQuestion[] {
  const activeFilter = PRACTICE_FILTERS.find((item) => item.id === filterId);
  const needle = normalizeText(query.trim());

  return questions.filter((question) => {
    if (activeFilter?.domainIds && !activeFilter.domainIds.includes(question.domainId)) {
      return false;
    }
    if (needle.length === 0) return true;

    const haystack = [
      question.prompt,
      question.domainTitle,
      question.explanation,
      ...question.options,
    ]
      .map(normalizeText)
      .join(" ");

    return haystack.includes(needle);
  });
}

export function filterIdForDomain(domainId: number): PracticeFilterId {
  const match = PRACTICE_FILTERS.find(
    (item) => item.domainIds !== null && item.domainIds.includes(domainId),
  );
  return match?.id ?? "todos";
}

/**
 * Only correct answers count towards the practice counter, and a question that
 * was already answered correctly is never counted twice.
 */
export function withCorrectAnswer(
  completedQuestionIds: ReadonlySet<string>,
  question: ExamQuestion,
  optionIndex: number,
): Set<string> {
  if (optionIndex !== question.correctIndex || completedQuestionIds.has(question.id)) {
    return new Set(completedQuestionIds);
  }

  const next = new Set(completedQuestionIds);
  next.add(question.id);
  return next;
}

export const STUDY_RESOURCES: StudyResource[] = [
  {
    label: "Objetivos oficiales CCST Cybersecurity",
    description: "Temario del examen 100-160 en Cisco",
    href: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-cybersecurity.html",
  },
  {
    label: "Cisco Networking Academy",
    description: "Ruta gratuita de preparación Junior Cybersecurity Analyst",
    href: "https://www.netacad.com/",
  },
  {
    label: "NIST Cybersecurity Framework",
    description: "Guía estándar de gestión de riesgos y respuesta a incidentes",
    href: "https://www.nist.gov/cyberframework",
  },
  {
    label: "OWASP Top 10",
    description: "Referencia de vulnerabilidades críticas en aplicaciones",
    href: "https://owasp.org/www-project-top-ten/",
  },
];

export function calculateDomainProgress(
  domain: StudyDomain,
  completedQuestionIds: ReadonlySet<string>,
): number {
  const domainQuestions = EXAM_QUESTIONS.filter((q) => q.domainId === domain.id);
  if (domainQuestions.length === 0) return domain.initialProgress;
  const masteredInSimulator = domainQuestions.filter((q) => completedQuestionIds.has(q.id)).length;
  const bonus = masteredInSimulator * 15;
  return Math.min(100, domain.initialProgress + bonus);
}
