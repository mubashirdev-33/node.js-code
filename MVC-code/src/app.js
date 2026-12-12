import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import connectToDB from './database/connectToDB.js'
import  authRoute  from './routes/authRoute.js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())
let PORT = process.env.PORT || 5500

app.use("/api/auth",authRoute)

app.listen(PORT,()=>{
    console.log("server in listining " + PORT);
    connectToDB()
})