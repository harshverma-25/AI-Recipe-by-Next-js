import mongoose, { Schema, model, models } from 'mongoose';

export interface IUserUsage {
  userId: string; // Clerk userId
  email: string;
  aiGenerationsToday: number;
  lastGenerationDate: Date;
  subscriptionTier: 'free' | 'premium';
  savedRecipes: string[]; // Recipe IDs
  createdAt: Date;
  updatedAt: Date;
}

const userUsageSchema = new Schema<IUserUsage>({
  userId: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  aiGenerationsToday: { type: Number, default: 0 },
  lastGenerationDate: { type: Date, default: Date.now },
  subscriptionTier: { type: String, enum: ['free', 'premium'], default: 'free' },
  savedRecipes: [{ type: String }], // Recipe ObjectIds
}, {
  timestamps: true
});

// Reset counter daily (we'll handle in code)
export const UserUsage = models.UserUsage || model<IUserUsage>('UserUsage', userUsageSchema);