import mongoose, { Document, Model } from 'mongoose';

export interface IUser extends Document {
  name?: string;
  email?: string;
  image: string | null;
  provider: 'google' | 'credentials';
  passwordHash: string | null;
  sessionsCount: number;
  lastActiveAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new mongoose.Schema<IUser>(
  {
    name:         { type: String, trim: true },
    email:        { type: String, unique: true, trim: true, lowercase: true },
    image:        { type: String, default: null },
    provider:     { type: String, enum: ['google', 'credentials'], default: 'credentials' },
    passwordHash: { type: String, default: null, select: false },
    sessionsCount:{ type: Number, default: 0 },
    lastActiveAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 });

const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) ||
  mongoose.model<IUser>('User', UserSchema);

export default User;
