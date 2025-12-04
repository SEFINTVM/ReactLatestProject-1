import { Outlet, useLocation } from "react-router-dom"
import Courses from './CourseList.Json'
import { useCallback, useMemo, useState } from "react"
import CourseList from "./CourseList"

export default function Course(){
    const state=useLocation()
    const [search,setSearch]=useState("")
    console.log(state);
    
    const handleSearch=useCallback((e)=>{
        setSearch(e.target.value)
    },[])
    const style={
        display:"flex",
        flexDirection:"column",
        width:"calc(75%)",
        justifyContent:"center",
    }

    const styleBox={
        backgroundColor:"blueviolet",
        margin:"15px",
        padding:"15px",
        color:"white",
        borderRadius:"10px",
        filter:"drop-shadow(2px 4px 6px black)"
    }
    const inputStyle={
        width:"35%",
        marginBottom:"20px",
        borderRadius:"25px"

    }

    const SearchFunction=useMemo(()=>{
       return Courses.filter((Course)=>Course.name.toLowerCase().includes(search.toLowerCase()))
    },[search])

    return(
        <>
            <div>
                <h1>Courses Us</h1>
                <h3> Courses Available : </h3>
                <div style={styleBox}>
                    <h3>Search Your Courses</h3><hr />
                    <input style={inputStyle} placeholder="Search The Courses......" className="form-control" type="search" name="search" id="" value={search} onChange={handleSearch} />
                    <div>
                        {
                            search.trim()!==""?(<CourseList course={SearchFunction}/>):(<h3>No Course Found !</h3>)
                        }
                    </div>
                </div>
                <div className="CourseArea" style={style}>
                    <Outlet/>
                </div>
            </div>

        </>
    )
}