export interface BodyPart {
  id: string;
  label: string;
  icon: string;
  specialties: string[];
}

export interface QuickSymptom {
  text: string;
  bodyPart: string;
}

export interface ConfidenceLevel {
  label: string;
  color: 'success' | 'warning' | 'danger';
  min: number;
}

export const BODY_PARTS: BodyPart[] = [
  { id: 'head',    label: 'Head',    icon: '🧠', specialties: ['Neurologist', 'ENT Specialist'] },
  { id: 'eyes',    label: 'Eyes',    icon: '👁️', specialties: ['Ophthalmologist'] },
  { id: 'throat',  label: 'Throat',  icon: '🗣️', specialties: ['ENT Specialist'] },
  { id: 'chest',   label: 'Chest',   icon: '🫁', specialties: ['Cardiologist', 'Pulmonologist'] },
  { id: 'stomach', label: 'Stomach', icon: '🤢', specialties: ['Gastroenterologist'] },
  { id: 'back',    label: 'Back',    icon: '🦴', specialties: ['Orthopedist', 'Physiotherapist'] },
  { id: 'joints',  label: 'Joints',  icon: '🦵', specialties: ['Orthopedist', 'Rheumatologist'] },
  { id: 'skin',    label: 'Skin',    icon: '🩹', specialties: ['Dermatologist'] },
  { id: 'general', label: 'General', icon: '🏥', specialties: ['General Physician'] },
];

export const QUICK_SYMPTOMS: QuickSymptom[] = [
  { text: 'Headache',              bodyPart: 'head' },
  { text: 'Stomach pain',          bodyPart: 'stomach' },
  { text: 'Back pain',             bodyPart: 'back' },
  { text: 'Feeling tired',         bodyPart: 'general' },
  { text: 'Sore throat',           bodyPart: 'throat' },
  { text: 'Joint pain',            bodyPart: 'joints' },
  { text: 'Skin rash',             bodyPart: 'skin' },
  { text: 'Chest tightness',       bodyPart: 'chest' },
  { text: 'Blurry vision',         bodyPart: 'eyes' },
  { text: 'Difficulty breathing',  bodyPart: 'chest' },
];

export const CONFIDENCE_LEVELS: Record<'HIGH' | 'MEDIUM' | 'LOW', ConfidenceLevel> = {
  HIGH:   { label: 'High',   color: 'success', min: 0.75 },
  MEDIUM: { label: 'Medium', color: 'warning', min: 0.4 },
  LOW:    { label: 'Low',    color: 'danger',  min: 0 },
};

export const MAX_QUESTIONS = 7;
export const CONFIDENCE_THRESHOLD = 0.75;

export const DISCLAIMER_TEXT =
  'This is not a medical diagnosis. The information provided is for educational purposes only. Always consult a qualified healthcare professional for medical advice, diagnosis, or treatment.';
