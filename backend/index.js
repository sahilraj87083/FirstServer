const express = require("express")

const app = express()

app.get("/", (req,res) => {
    res.send("Server is ready")
})

const port = 3000

const jokes = {
  "jokes": [
    {
      "id": 1,
      "title": "Smartphone Problem",
      "description": "My smartphone is getting smarter. Every month it asks for more money."
    },
    {
      "id": 2,
      "title": "Exam Joke",
      "description": "I failed math so many times at school, I can’t even count."
    },
    {
      "id": 3,
      "title": "Hospital Wi-Fi",
      "description": "I wanted to visit the hospital but they didn’t have Wi-Fi. Couldn’t risk it."
    },
    {
      "id": 4,
      "title": "Broken Pencil",
      "description": "Why was the pencil sad? Because it was pointless."
    },
    {
      "id": 5,
      "title": "Code Joke",
      "description": "I told my laptop I needed a break, and now it refuses to work."
    }
  ]
}

app.get('/api/jokes', (req, res)=> {
    res.send(jokes)
})

app.listen(port, () => {
    console.log(`server is at buzzing ${port}`)
})