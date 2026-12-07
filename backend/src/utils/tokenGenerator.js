import jwt from 'jsonwebtoken'

export const generateAccessToken = (userID) => {
    const token = jwt.sign({ userID }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" })
    return token
}

export const generateRefreshToken = (userID) => {
    const token = jwt.sign({ userID }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" })
    return token
}