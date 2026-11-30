
import mongoose from "mongoose";
import { BRANCH_STATUS } from "../utils/constants.js";

const branchSchema = new mongoose.Schema(
  {
    businessId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    isHeadquarters: {
      type: Boolean,
      default: false,
    },

    address: {
      street: { type: String, trim: true, default: "" },
      city: { type: String, trim: true, default: "" },
      state: { type: String, trim: true, default: "" },
      country: { type: String, trim: true, default: "" },
      postalCode: { type: String, trim: true, default: "" },
    },

    phone: {
      type: String,
      trim: true,
      default: null,
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: null,
    },

    managerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    status: {
      type: String,
      enum: Object.values(BRANCH_STATUS),
      default: BRANCH_STATUS.ACTIVE,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Branch codes must be unique within each business.
branchSchema.index(
  { businessId: 1, code: 1 },
  { unique: true }
);

branchSchema.index({ businessId: 1, status: 1 });

const Branch =
  mongoose.models.Branch ||
  mongoose.model("Branch", branchSchema);

export default Branch;
