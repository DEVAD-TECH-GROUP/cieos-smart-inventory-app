
import mongoose from "mongoose";
import {
  BUSINESS_ROLES,
  STAFF_RESPONSIBILITIES,
  PERMISSIONS,
  MEMBERSHIP_STATUS,
} from "../utils/constants.js";

const membershipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    businessId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },

    role: {
      type: String,
      enum: Object.values(BUSINESS_ROLES),
      required: true,
    },

    responsibilities: {
      type: [
        {
          type: String,
          enum: STAFF_RESPONSIBILITIES,
        },
      ],
      default: [],
    },

    permissions: {
      type: [
        {
          type: String,
          enum: PERMISSIONS,
        },
      ],
      default: [],
    },

    // Empty means no assigned branch IDs.
    // OWNER has access to all branches through role rules.
    branchIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Branch",
      },
    ],

    status: {
      type: String,
      enum: Object.values(MEMBERSHIP_STATUS),
      default: MEMBERSHIP_STATUS.ACTIVE,
    },

    invitedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    joinedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// A user should have only one membership per business.
membershipSchema.index(
  { userId: 1, businessId: 1 },
  { unique: true }
);

membershipSchema.index({ businessId: 1, role: 1, status: 1 });

membershipSchema.index({ userId: 1, status: 1 });

const Membership =
  mongoose.models.Membership ||
  mongoose.model("Membership", membershipSchema);

export default Membership;
