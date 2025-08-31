import React, { useEffect } from 'react'
import {io} from "socket.io-client"

const App = () => {
  const socket = io("http://localhost:4000/")

  useEffect(()=>{
    socket.on("connect",()=>{
      console.log("Connect",socket.id);
    })
  },[])
  return ( <div>app</div>)
  
}

export default App