const PORT = 4600


const express = require('express')
const router = require('./routes/userRouter')
const app = express()

app.use(express.json())
app.use(router)

app.listen(PORT, () =>{
 console.log(`My server is running on port ${PORT}`)
})

