
import crypto from "crypto";
import jwt from "jsonwebtoken";
import RefreshToken from "../models/RefreshToken.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

const getDurationInMilliseconds = (duration) => {
  const match = String(duration).match(/^(\d+)(s|m|h|d)$/);

  if (!match) {
    throw new Error("Invalid token expiration format.");
  }

  const units = {
    s: 1000,
    m: 60000,
    h: 3600000,
    d: 86400000,
  };

  return Number(match[1]) * units[match[2]];
};

export const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

export const createAccessToken = (userId) => {
  if (!ACCESS_SECRET) {
    throw new Error("JWT_ACCESS_SECRET is not configured.");
  }

  return jwt.sign({}, ACCESS_SECRET, {
    subject: String(userId),
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
    issuer: "cieos-smart-inventory",
    audience: "cieos-smart-inventory-users",
  });
};

export const verifyAccessToken = (token) => {
  if (!ACCESS_SECRET) {
    throw new Error("JWT_ACCESS_SECRET is not configured.");
  }

  return jwt.verify(token, ACCESS_SECRET, {
    issuer: "cieos-smart-inventory",
    audience: "cieos-smart-inventory-users",
  });
};

export const createRefreshToken = async ({
  userId,
  familyId = crypto.randomUUID(),
  userAgent = null,
  ipAddress = null,
}) => {
  const rawToken = crypto.randomBytes(64).toString("hex");
  const tokenHash = hashToken(rawToken);

  const duration =
    process.env.JWT_REFRESH_EXPIRES_IN || "7d";

  const expiresAt = new Date(
    Date.now() + getDurationInMilliseconds(duration)
  );

  await RefreshToken.create({
    userId,
    tokenHash,
    familyId,
    expiresAt,
    userAgent,
    ipAddress,
  });

  return { token: rawToken, familyId, expiresAt };
};

export const revokeRefreshToken = async (
  rawToken,
  replacedByTokenHash = null
) => {
  return RefreshToken.findOneAndUpdate(
    {
      tokenHash: hashToken(rawToken),
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    {
      $set: {
        revokedAt: new Date(),
        replacedByTokenHash,
      },
    },
    { new: true }
  );
};

export const revokeAllUserSessions = async (userId) => {
  return RefreshToken.updateMany(
    { userId, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );
};
