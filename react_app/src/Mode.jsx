import { useState } from 'react';

function Mode() {
    const [CurrMode, setCurrMode] = useState("#000");

  


  return (
    <div >
      <input type="color" value={"#000"} onChange={e=>setCurrMode(e.target.value)} />

      <div style={{backgroundColor:CurrMode, width:"300px", height:"400px"}}>
        <h3>This is the {CurrMode.mode} Mode</h3>
      </div>
    </div>
  );
}

export default Mode;
