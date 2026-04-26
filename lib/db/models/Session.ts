import mongoose, { Document, Model, Types } from 'mongoose';

export interface ICondition {
  name: string;
  confidence: string;
  confidenceScore: number;
  reason: string;
  specialty: string;
}

export interface IYogaRecommendation {
  name: string;
  description: string;
  benefit: string;
}

export interface IMessage {
  role: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  metadata: Record<string, unknown>;
}

export interface ISessionContext {
  symptoms: string[];
  answers: unknown[];
  questionsAsked: string[];
  confidenceScore: number;
}

export interface ISessionResults {
  conditions: ICondition[];
  lifestyle: string[];
  yoga: IYogaRecommendation[];
  redFlags: string[];
  whenToSeeDoctor: string;
}

export interface ISession extends Document {
  initialText: string;
  bodyPart: string | null;
  extractedSymptoms: Record<string, unknown>;
  context: ISessionContext;
  messages: IMessage[];
  status: 'active' | 'completed' | 'error';
  results: ISessionResults;
  userId: Types.ObjectId | null;
  questionsCount: number;
  completedAt: Date | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const SessionSchema = new mongoose.Schema<ISession>(
  {
    initialText: { type: String, required: true, trim: true },
    bodyPart:    { type: String, default: null },

    extractedSymptoms: { type: mongoose.Schema.Types.Mixed, default: {} },
    context: {
      symptoms:       { type: [String], default: [] },
      answers:        { type: [mongoose.Schema.Types.Mixed], default: [] },
      questionsAsked: { type: [String], default: [] },
      confidenceScore:{ type: Number, default: 0 },
    },

    messages: [
      {
        role:      { type: String, enum: ['user', 'ai', 'system'], required: true },
        content:   { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        metadata:  { type: mongoose.Schema.Types.Mixed, default: {} },
      },
    ],

    status: { type: String, enum: ['active', 'completed', 'error'], default: 'active' },
    results: {
      conditions: [{ name: String, confidence: String, confidenceScore: Number, reason: String, specialty: String }],
      lifestyle:  [String],
      yoga:       [{ name: String, description: String, benefit: String }],
      redFlags:   [String],
      whenToSeeDoctor: String,
    },

    userId:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    questionsCount: { type: Number, default: 0 },
    completedAt:  { type: Date, default: null },
    ipAddress:    { type: String, default: null },
    userAgent:    { type: String, default: null },
  },
  { timestamps: true }
);

SessionSchema.index({ userId: 1, createdAt: -1 });
SessionSchema.index({ status: 1 });
SessionSchema.index({ createdAt: -1 });

const Session: Model<ISession> =
  (mongoose.models.Session as Model<ISession>) ||
  mongoose.model<ISession>('Session', SessionSchema);

export default Session;
