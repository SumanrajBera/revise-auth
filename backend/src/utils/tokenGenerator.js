import jwt from 'jsonwebtoken'

export const generateAccessToken = (userID) => {
    const token = jwt.sign({ userID }, process.env.ACCESS_TOKEN, { expiresIn: "15m" })
    return token
}

export const generateRefreshToken = (userID) => {
    const token = jwt.sign({ userID }, process.env.REFRESH_TOKEN, { expiresIn: "7d" })
    return token
}