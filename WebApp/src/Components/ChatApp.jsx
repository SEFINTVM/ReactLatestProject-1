import React, { useReducer } from 'react'
import { Chatreducer, initialvalue } from './ChatReducer'


function ChatApp() {
    const [state,dispatch]=useReducer(Chatreducer,initialvalue);

    const style={
        Chatbox:{
            border:"1px gray",
            width:"600px",
            padding:"15px",
            borderRadius:"15px",
            boxShadow:"2px 4px 6px gray",
            margin:"auto",
            marginTop:"20px",
            backgroundColor:"#ece9edff",
            height:"500px",
        },
        button:{
            color:"white",
            backgroundColor:"blueviolet",
            padding:"10px",
            borderRadius:"10px",
            border:"none",
            cursor:"pointer",
            marginRight:"10px",
            marginTop:"10px",
            fontWeight:"bold"
        },
        butAlign:{
            textAlign:"center",
            marginTop:"10px",
        },
        msg:{
            border:"1px gray",
            width:"550px",
            height:"300px",
            padding:"15px",
        },
        h:{
            color:"blueviolet",
            textAlign:"center"
        },
        fullBox:{
            height:"100vh",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            flexDirection:"column"
        }
    }
  return (
    <div style={style.fullBox}>
        <div style={style.Chatbox}>
            <h1 style={style.h}>Chat App Using useReducer</h1><hr />
            <div style={style.msg}>
                <h3>Users :</h3>
                <ul >{state.users.map(item=><li key={item.id}>{item.name}</li>)}</ul><br />
                <h3>Messages :</h3>
                <ul><li> {state.messages.map((item,index)=><li key={index} >{item}</li>)}</li></ul>

                <h4>{state.typing}</h4>
            </div>

            <div style={style.butAlign}>
                <button style={style.button} type='button' onClick={()=>dispatch({type:"USERJOIN",user:{id:101,name:"Sefin"}})}>User Join</button>
                <button style={style.button} type='button' onClick={()=>dispatch({type:"MESSAGE",payload:"Hai Hello GoodMorning",id:101})}>User Message</button>
                <button style={style.button} type='button' onClick={()=>dispatch({type:"USERTYPING" ,payload:"is Typing...",id:101})}>User Typing</button>
                <button style={style.button} type='button' onClick={()=>dispatch({type:"DELETEUSER" ,id:101})}>User Left</button>
            </div>
        </div>
    </div>
  )
}

export default ChatApp