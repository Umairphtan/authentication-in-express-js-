const express = require('express')
const app = express()
const port = 7000
const cors = require("cors")
const dataconnect = require("./connect")
const userRoutes = require("./routes/user")
const cookieparser = require("cookie-parser")
const admin = require("../authentications/routes/adminroutes")


// monogodb connected?\/
dataconnect()
app.use(express.json());
app.use(cors())
app.use(cookieparser())

app.use("/user", userRoutes)
app.use("/admin", admin)

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
