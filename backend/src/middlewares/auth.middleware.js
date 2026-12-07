import jwt from 'jsonwebtoken'

const decodeToken = (token, tokenSecret) => {
    const decoded = jwt.verify(token, tokenSecret)
    return decoded.userID
}

export const verifyUser = async (req, res, next) => {
    const accessToken = req.cookies.accessToken

    if (!accessToken) {
        return res.status(401).json({
            message: "Access token required"
        })
    }

    try {
        const userID = decodeToken(
            accessToken,
            process.env.ACCESS_TOKEN_SECRET
        )

        req.userID = userID
        return next()

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired access token"
        })
    }
}