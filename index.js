require('dotenv').config()

const express = require('express');

const app = express()

const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
  res.send('rishudotcom')
})
app.get('/login',(req,res)=>{
  res.send('<h2>please login at juncture')
})
app.get('/youtube',(req,res)=>{
  res.send('<h2> At juncture</h2>')
})
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})