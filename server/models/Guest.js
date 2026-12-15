import crypto from 'node:crypto';
import mongoose from 'mongoose';

const guestSchema = new mongoose.Schema(
  {
    guestId: {
      type: String,
      required: true,
      unique: true,
      default: () => crypto.randomUUID(),
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    token: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    visitCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastVisitedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

guestSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id.toString(),
    guestId: this.guestId,
    name: this.name,
    token: this.token,
    visitCount: this.visitCount,
    lastVisitedAt: this.lastVisitedAt,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Guest = mongoose.models.Guest || mongoose.model('Guest', guestSchema);

export default Guest;
