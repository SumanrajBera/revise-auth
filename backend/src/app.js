import dotenv from 'dotenv'

if (process.env.NODE_ENV !== "production") {
    dotenv.config();
}

import express from 'express'
import cookieParser from 'cookie-parser'

export const app = express()

app.use(express.json())
app.use(cookieParser())