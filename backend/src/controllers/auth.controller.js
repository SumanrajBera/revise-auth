import {userModel} from '../models/user.model.js'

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