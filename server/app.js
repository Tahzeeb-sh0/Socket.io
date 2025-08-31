import express from "express";
import { Server } from "socket.io";
import {createServer} from "http"
import cors from "cors"

const app = express();
const port = 4000;

const server = createServer(app)
const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true,
    }
})

app.use(cors())

app.get("/",(req,res)=>{
    res.send("Hello word")

})

io.on("connection",(socket)=>{
    console.log("User connected");
    console.log("id", socket.id);
})
server.listen(port,()=>{
    console.log(`app listen on this port ${port}`);
})
