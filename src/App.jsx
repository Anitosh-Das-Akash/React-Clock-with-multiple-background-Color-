
import Clock from './Clock.jsx'
import { useState } from "react";




function App(){

  const [color,setColor]=useState("green");

  return(
    <div>

      <select onChange={(event)=>setColor(event.target.value)}>
        <option value={"blue"}>Blue</option>
        <option value={"red"}>Red</option>
        <option value={"green"}>Green</option>
        <option value={"orange"}>Orange</option>
      </select>

      <Clock color={color} />


     
      
      
      
    </div>
  )
}



export default App;