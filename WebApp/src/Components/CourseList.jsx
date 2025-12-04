import React from 'react'

function CourseList({course}) {
    console.log("Course List rendering");
    const style={
        marginBottom:"15px",
        fontWeight:"bold"
    }
    
  return (
    <div>
        <ul>
            {
                course.map((item)=>(
                <li style={style} key={item.id}>{item.name}</li>
                ))
            }
        </ul>
    </div>
  )
}

export default React.memo(CourseList)