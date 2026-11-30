import dotenv from 'dotenv'

if (process.env.NODE_ENV !== "production") {
    dotenv.config();
}

import express from 'express'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.route.js';

export const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)