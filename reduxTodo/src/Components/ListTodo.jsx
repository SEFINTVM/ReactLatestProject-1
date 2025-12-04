import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { AiFillEdit,AiOutlineCloseCircle } from 'react-icons/ai';
import { deleteToDo,editToDo } from '../reducers/TodoReducer.jsx';



function Listtodo() {
    const {todoList}=useSelector((state)=>state.toDo);
    const dispatch=useDispatch();
    const [edit,setEdit]=useState(false);
    const [state,setState]=useState({
        id:"",
        content:"",
        contentError:null
    })

    const {id,content,contentError}=state;

    const style={
        list: {
            width: "min(720px, 100%)",
            margin: "12px auto",
            padding: "16px",
            borderRadius: "14px",
            background: "rgba(255, 255, 255, 0.10)",
            border: "1px solid rgba(255, 255, 255, 0.25)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            color: "#fff",
            fontSize: "18px",
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
        },
        ul: {
            padding: 0,
            marginTop: "20px",
        },
        text: {
            marginLeft: "10px"
        },
        EDDEbtn:{
            display:"flex",
            gap:"12px"
        },
        btn2:{
            border:"none",
            backgroundColor:"transparent",
            color:"#fff",
        }
    }
    
    const editToggle=(id,content)=>{
        console.log("step1: Edit Toggled");
        
        setEdit(!edit);
        setState({...state,id,content})
    }

    const add=()=>{

        if(content===""){
            setState({...state,contentError:"Content cannot be empty"});
            return;
        }
        console.log("step3: Dispatching editToDo Action");
        dispatch((editToDo({content,id})));
        setEdit(false);
        
    }

    const handleChange=(e)=>{

        console.log(e.target.value);
        setState({...state,[e.target.name]:e.target.value,'[${e.target.name}Error]':null});
        console.log("step2 : value added");
        
        
    }
    
    

  return (
    <div >
        <ul type='none' style={style.ul}>
            {
                edit?
                    <div>
                        <div style={{display:"flex",alignItems:"center",gap:"12px"}} >
                            <input className='form-control'  type="text" value={content} name="content" onChange={handleChange} />
                            <button  type="button"  className='button btn btn-outline-primary' onClick={add}>Add</button>
                        </div>
                        {contentError?<div className='error'>{contentError}</div>:null}
                    </div>
                
                :
                
                todoList.map((item,index)=>(
                <li style={style.list} key={item.id}><span style={style.text}>{item.content}</span>
                   <div style={style.EDDEbtn} >
                        
                        <AiOutlineCloseCircle  onClick={()=>dispatch(deleteToDo({id:item.id}))}/>
                        <AiFillEdit onClick={()=>editToggle(item.id,item.content)} />

                   </div>
                </li>
            ))
            }
        </ul>
    </div>
  )
}

export default Listtodo