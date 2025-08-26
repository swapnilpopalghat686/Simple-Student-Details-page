import React from 'react'
import { useState } from 'react'
import { useRef } from 'react';


const Task = () => {

   const stud1 = [{ id: 1, name: 'Nikhil Hulawale', email: 'nikhil@gmail.com', skill: 'React ' }]
    const stud2 = [{ id: 2, name: 'Viraj Thube', email: 'viraj@gmail.com', skill: 'MERN STack ' }]
    const stud3 = [{ id: 3, name: 'Swapnil Popalghat', email: 'swapnil@gmail.com', skill: 'Front-end' }]

    // 1 step (state define)
     const [data, setData] = useState(stud1)

    // 4 step(define useref means hooks)
    const result = useRef()

     
    // 3 step(conditional rendering)
    const getEmp = () => {
        

        if (result.current.value === 'stud1') {
            setData(stud1)

        }
        else if (result.current.value === 'stud2') {
            setData(stud2)
        }
        else {
            setData(stud3)
        }

    }
    
  return (
    <div>

        <h1>STUDENT DETAILS </h1>

            <h2>Show Any one Student Details</h2>

          {/* 2 step */}
          {/* using map method */}
           {
                data.map((val, index) => {
                    return (
                        <>

                            <h3>Your Name: <mark> {val.name}</mark> </h3>
                            <h3>Your Email:<mark> {val.email}</mark></h3>
                            <h3>Your SKill:<mark> {val.skill}</mark> </h3>
                        </>
                    )
                })
            }

            <hr />

            <label htmlFor="">Choose Emp: </label>
            <select name="emp" id="" style={{ padding: '10px 30px' }} ref={result} onChange={() => getEmp()}>
                <option value="stud1"> Student 1</option>
                <option value="stud2" >Student 2</option>
                <option value="stud3"> Student 3</option>
            </select>
      
    </div>
  )
}

export default Task
