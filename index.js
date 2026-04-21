
const express = require("express")
const cors = require("cors")
require("dotenv").config()


const app = express()

//middleware
app.use(express.json())
app.use(cors())

//handle routes
const genderRoute = require("./route/genderRoute")
app.use("/api", genderRoute)

//handle preflight
app.use((req, res, next) => {
  if (req.method === "options") {
    return res.status(200)
  }
  next()
})

const PORT = 3000

app.listen(PORT, () => {
  console.log("Server is running on " + PORT)
})