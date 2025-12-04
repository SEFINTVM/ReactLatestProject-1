import React from 'react'
import { useLocation } from 'react-router-dom'

export default function java() {
  let course=useLocation()
  let name=course.state.name
  let duration=course.state.Dur
  let Fee=course.state.Fee
  
  const style={
        display:"flex",
        flexDirection:"column",
        width:"calc(75%)",
        justifyContent:"center",
        alignItems:"center",
        marginLeft:"200px",
        boxShadow:"0 0 15px black",
        borderRadius:"10px",
        marginTop:"80px"
    }
  return (
    <div>
      <div className="CourseCard" style={style}>
                <h2>Course Name : {name}</h2>
                <h4>Course Duration : {duration}</h4>
                <h3>Total Fee : {Fee}</h3>

            </div>
    </div>
  )
}

