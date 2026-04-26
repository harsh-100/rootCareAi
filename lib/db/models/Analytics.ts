import mongoose, { Document, Model, Types } from 'mongoose';

export type AnalyticsEvent =
  | 'session_start'
  | 'question_answered'
  | 'session_complete'
  | 'session_error'
  | 'page_view'
  | 'rate_limit_hit';

export interface IAnalytics extends Document {
  event: AnalyticsEvent;
  sessionId: Types.ObjectId | null;
  userId: Types.ObjectId | null;
  metadata: Record<string, unknown>;
  ipAddress: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const AnalyticsSchema = new mongoose.Schema<IAnalytics>(
  {
    event: {
      type: String,
      required: true,
      enum: ['session_start', 'question_answered', 'session_complete', 'session_error', 'page_view', 'rate_limit_hit'],
    },
    sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', default: null },
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User',    default: null },
    metadata:  { type: mongoose.Schema.Types.Mixed, default: {} },
    ipAddress: { type: String, default: null },
  },
  { timestamps: true }
);

AnalyticsSchema.index({ event: 1, createdAt: -1 });
AnalyticsSchema.index({ sessionId: 1 });

const Analytics: Model<IAnalytics> =
  (mongoose.models.Analytics as Model<IAnalytics>) ||
  mongoose.model<IAnalytics>('Analytics', AnalyticsSchema);

export default Analytics;
