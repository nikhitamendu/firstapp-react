import React, { useState } from 'react'

export default function StoringData() {
    const [name,setName]=useState("React")
    const[year,setYear]=useState("2008")
    const[mySelf,setmySelf]=useState({name:"Nikhita",age:25,gender:"female"})   //object so curly braces
    const[mark,setMarks]=useState([100,25,39,46])  //array so square braces
    
  return (
    <div>
        <p>name</p>
      <h1>{name},{year}</h1>
      <h1>{mySelf.name},{mySelf.age},{mySelf.gender}</h1>
      {/* <h1>{mark[0]},{mark[1]}</h1> */}
      {                            //we have to write js code in {} in react
        mark.map((i)=>(                
            <span>{i} </span>           //span for displaying the values in one line
        ) )
      
      
      }

    </div>
  )
}
export function SecondComponent(){
    return(
        <div>
            Nikhita
        </div>
    )
}
