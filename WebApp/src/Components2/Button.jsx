import React from 'react'

function Button(props) {
    console.log(`button component Rendering... ${props.children}`);
  return (
    <div>
        <button type="button" onClick={props.handleClick}>{props.children}</button>
    </div>
  )
}
export default React.memo(Button);