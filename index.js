import express from 'express'
import mongoose from 'mongoose'
import  router  from './router/router.js'
const app = express()
const port = 4000
const db_URL = 'mongodb+srv://Abdyrahman:82860712A@sport.txxrtc7.mongodb.net/?appName=sport'

app.use(express.json())
app.use("/api",router)

async function startProject(){
    try{
        await mongoose.connect(db_URL)
        app.listen(port,()=> {
            console.log(`server work on http://localhost:${port}`);    
        })
        
    }catch(e){
        throw new Error(e)
    }
}

startProject()