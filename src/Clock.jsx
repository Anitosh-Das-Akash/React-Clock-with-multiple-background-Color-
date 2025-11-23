import { useState, useEffect } from "react";





function Clock({color}){

    const [time,setTime]=useState(0);

    useEffect(()=>{

    setInterval(()=>{
        setTime(new Date().toLocaleTimeString());
    },1000);


    },[])
    return(
        <div>
            <h1 style={{backgroundColor:color,padding:"10px",color:"gray",borderRadius:"5px"
            }}>{time}</h1>
        </div>
    )
}

export default Clock;