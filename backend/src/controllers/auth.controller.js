import { userModel } from '../models/user.model.js'
import bcrypt from "bcrypt"
import { generateAccessToken, generateRefreshToken } from '../utils/tokenGenerator.js'
import { sessionModel } from '../models/session.model.js'
import { generateTime } from '../utils/timeGenerator.js'

export const signupController = async (req, res) => {
    try {
        const { username, email, password } = req.body

        const user = await userModel.findOne({
            $or: [
                { email }, { username }
            ]
        })

        if (user) return res.status(409).json({
            message: "User with such email or username already exists"
        })

        await userModel.create({ username, email, password })

        res.status(201).json({ message: "User registered successfully" })
    } catch (err) {
        console.error(err)
    }
}

export const loginController = async (req, res) => {
    try {
        const { identifier, password } = req.body

        const user = await userModel.findOne({
            $or: [
                { email: identifier },
                { username: identifier }
            ]
        }).select("+password")

        if (!user) return res.status(401).json({
            message: "Invalid Credentials"
        })

        const passwordCorrect = await bcrypt.compare(password, user.password)

        if (!passwordCorrect) return res.status(401).json({
            message: "Invalid Credentials"
        })

        const accessToken = generateAccessToken(user._id)
        const refreshToken = generateRefreshToken(user._id)

        await sessionModel.deleteOne({ userID: user._id })
        await sessionModel.create({ userID: user._id, refreshToken, expiresAt: new Date(generateTime()) })

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({ message: "Log in successful" })
    } catch (err) {
        console.error(err)
    }
}