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
];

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