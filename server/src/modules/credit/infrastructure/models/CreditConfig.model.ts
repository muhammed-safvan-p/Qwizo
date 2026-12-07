import mongoose, { Schema, type Model } from 'mongoose';

export interface ICreditPackDoc {
  packId: string;
  name: string;
  credits: number;
  priceINR: number;
  description: string;
  isActive?: boolean;
}

export interface ICreditConfigDoc {
  _id: string;
  signupBonusCredits: number;
  creditPacks: ICreditPackDoc[];
  creditRules: Record<string, number>;
  updatedAt: Date;
}

const creditPackSchema = new Schema<ICreditPackDoc>(
  {
    packId: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, min: 1 },
    priceINR: { type: Number, required: true, min: 1 },
    description: { type: String, default: '', trim: true },
    isActive: { type: Boolean, default: true },
  },
  { _id: false },
);

const creditConfigSchema = new Schema<ICreditConfigDoc>(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    signupBonusCredits: {
      type: Number,
      required: true,
      min: 0,
    },
    creditPacks: {
      type: [creditPackSchema],
      required: true,
      default: [],
    },
    creditRules: {
      type: Schema.Types.Mixed,
      required: true,
      default: {},
    },
  },
  {
    timestamps: { createdAt: false, updatedAt: true },
    collection: 'creditConfigs',
  },
);

export const CreditConfigModel: Model<ICreditConfigDoc> =
  mongoose.models.CreditConfig ||
  mongoose.model<ICreditConfigDoc>('CreditConfig', creditConfigSchema);
