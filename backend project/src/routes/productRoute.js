import express from 'express'
import { authunticateUser } from '../middleware/middlerware.js'

const productRoute = express.Router()
productRoute.post("/product",authunticateUser)


export default productRoute