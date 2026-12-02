import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const sessionSchema = new mongoose.Schema({
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    refreshToken: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    }
})

sessionSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

sessionSchema.pre("save", async function () {
    if (!this.isModified("refreshToken")) return

    this.refreshToken = await bcrypt.hash(this.refreshToken, 10)
})

export const sessionModel = mongoose.model("Session", sessionSchema);