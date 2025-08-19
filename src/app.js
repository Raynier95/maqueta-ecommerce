import express from "express";
import { PORT } from "./config.js";
import routerIndex from "./routes/routes.js";
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(express.static(path.join(__dirname,'../public')))

app.use(routerIndex)

app.use((req,res)=>{
    res.status(404).send('Error 404 NOT FOUND')
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`)
})