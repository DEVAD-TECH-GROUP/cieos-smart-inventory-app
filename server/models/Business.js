
import mongoose from "mongoose";
import {
  BUSINESS_INDUSTRIES,
  BUSINESS_STATUS,
  ONBOARDING_STATUS,
} from "../utils/constants.js";

const businessSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: /^[a-z0-9-]+$/,
    },

    ownerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    industry: {
      type: String,
      enum: BUSINESS_INDUSTRIES,
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: null,
    },

    phone: {
      type: String,
      trim: true,
      default: null,
    },

    website: {
      type: String,
      trim: true,
      default: null,
    },

    address: {
      street: { type: String, trim: true, default: "" },
      city: { type: String, trim: true, default: "" },
      state: { type: String, trim: true, default: "" },
      country: { type: String, trim: true, default: "" },
      postalCode: { type: String, trim: true, default: "" },
    },

    settings: {
      currency: {
        type: String,
        default: "NGN",
        uppercase: true,
      },

      timezone: {
        type: String,
        default: "Africa/Lagos",
      },

      dateFormat: {
        type: String,
        default: "DD/MM/YYYY",
      },

      taxEnabled: {
        type: Boolean,
        default: false,
      },

      taxRate: {
        type: Number,
        min: 0,
        max: 100,
        default: 0,
      },
    },

    status: {
      type: String,
      enum: Object.values(BUSINESS_STATUS),
      default: BUSINESS_STATUS.ACTIVE,
    },

    onboardingStatus: {
      type: String,
      enum: Object.values(ONBOARDING_STATUS),
      default: ONBOARDING_STATUS.NOT_STARTED,
    },

    onboardingCompletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

businessSchema.index(
  { slug: 1 },
  { unique: true }
);

businessSchema.index({ ownerUserId: 1, createdAt: -1 });

const Business =
  mongoose.models.Business ||
  mongoose.model("Business", businessSchema);

export default Business;
