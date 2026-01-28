require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('sarangbaraskar')
})

app.get("/login",(req,res)=>{
    res.send('<h1>My name is sarang</h1>')
})

app.get("/youtube",(req,res)=>{
    res.send("<h2>bhai bhai kem party</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
