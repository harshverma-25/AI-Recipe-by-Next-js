import mongoose, { Schema, model, models } from 'mongoose';

export interface IRecipe {
  _id?: string;
  title: string;
  instructions: string;
  ingredients: string[];
  category?: string;
  area?: string;
  mealThumb?: string;
  youtube?: string;
  tags?: string[];
  source: 'mealdb' | 'ai';
  createdBy?: string;
  savedBy: string[]; // Array of user IDs who saved this
  views: number;
  isPremium?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const recipeSchema = new Schema<IRecipe>({
  title: { type: String, required: true, index: true },
  instructions: { type: String, required: true },
  ingredients: [{ type: String, required: true }],
  category: { type: String },
  area: { type: String },
  mealThumb: { type: String },
  youtube: { type: String },
  tags: [{ type: String }],
  source: { type: String, enum: ['mealdb', 'ai'], required: true },
  createdBy: { type: String }, // Clerk userId for AI recipes
  savedBy: [{ type: String }], // Clerk userIds
  views: { type: Number, default: 0 },
  isPremium: { type: Boolean, default: false },
}, {
  timestamps: true
});

// Create text index for search
recipeSchema.index({ title: 'text', ingredients: 'text', category: 'text' });

export const Recipe = models.Recipe || model<IRecipe>('Recipe', recipeSchema);