import React from 'react'

function Count(props) {
    console.log("count component Rendering...");
  return (
    <div>{props.text} is {props.count}</div>
  )
}
export default React.memo( Count);