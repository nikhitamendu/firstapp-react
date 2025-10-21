import React, { useState } from 'react'

export default function List2() {
    const [empList, setempList] =
         useState([{ id:1,name: "Nikhita", age: 25, gender: "female", salary: 800000 },
         { id:2,name: "Neeha", age: 34, gender: "Female", salary: 40000 },
         {id:3, name: "Mounica", age: 26, gender: "Female", salary: 30000 },
         { id:4,name: "Kyaathi", age: 24, gender: "female", salary: 20000 },
         { id:5,name: "Udanya", age: 34, gender: "Female", salary: 90000 }])

    return (
        <div>
            <h1>EMPLOYEE LIST</h1>
            {
                empList.map((i) => (
                    <ul key={i.id}>
                        <p>Name Age Gender Salary</p>
                        <li>{i.name} {i.age} {i.gender} {i.salary}</li>
                    </ul>
                ))
            }
        </div>
    )
}
