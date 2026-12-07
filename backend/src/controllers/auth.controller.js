import { userModel } from '../models/user.model.js'
import bcrypt from "bcrypt"
import { generateAccessToken, generateRefreshToken } from '../utils/tokenGenerator.js'
import { sessionModel } from '../models/session.model.js'
import { generateTime } from '../utils/timeGenerator.js'
import jwt from 'jsonwebtoken'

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

export const getMeController = async (req, res) => {

}

export const refreshTokenController = async (req, res) => {
    const refreshToken = req.cookies.refreshToken

    if (!refreshToken) return res.status(401).json({ message: "Token expired. Please! Login again." })

    try {
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET)

        const session = await sessionModel.findOne({ userID: decoded.userID })

        if (!session) return res.status(401).json({ message: "Session expired. Please login again" })

        const tokenIsValid = await bcrypt.compare(refreshToken, session.refreshToken)

        if (!tokenIsValid) return res.status(401).json({ message: "Token is invalid. Please login again" })

        const accessToken = generateAccessToken(session.userID)
        const newRefreshToken = generateRefreshToken(session.userID)

        const hashedToken = await bcrypt.hash(newRefreshToken, 10)

        const updatedSession = await sessionModel.findOneAndUpdate(
            {
                _id: session._id,
                refreshToken: session.refreshToken
            },
            {
                refreshToken: hashedToken,
                expiresAt: new Date(generateTime())
            }
        )

        if (!updatedSession) {
            return res.status(401).json({ message: "Session already rotated" })
        }

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.sendStatus(204)

    } catch (err) {
        console.error(err)
        return res.status(401).json({ message: "Please! Login Again" })
    }
}