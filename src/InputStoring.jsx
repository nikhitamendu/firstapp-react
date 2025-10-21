import React, {useState}  from 'react'

export default function InputStoring() {
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    function handleSubmit(){
        console.log(email,password)
    }
    function handleEmail(e){
        setEmail(e.target.value)
    }
    function handlePassword(e){
        setPassword(e.target.value)    //target ante console lo untadi
    }
  return (
    <div>
      <input type="text" 
       name="password"
       placeholder='Enter password'
       onChange={handlePassword}
      />
     <input type="text"
      name="email"
      placeholder="Enter email"
      onChange={handleEmail}
     />
     <button onClick={handleSubmit}>Click</button>
    </div>
  )
}
