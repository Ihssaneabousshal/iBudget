const express = require('express')
const app = express()
const cors = require('cors')
var cookieParser = require('cookie-parser')

require("dotenv").config();


const authRouter = require('./routers/authRoutes')
const transactionRouter = require('./routers/transactionRoutes')

app.use(express.json())
app.use(cors({
  origin: 'http://localhost:3001', 
  credentials: true
}))
app.use(cookieParser())


//user routers
app.use('/user' , authRouter)

//transaction routers

app.use('/' , transactionRouter)

app.listen(3000,  () => {
  console.log(`App running on port 3000.`)
})