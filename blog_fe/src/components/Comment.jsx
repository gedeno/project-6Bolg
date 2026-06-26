import api from "../authPages/api";
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

export const Comment_post = () => {
    const [input , setinput] = useState({})

    const { id } = useParams();

    const inputhandel = (e) =>{
        setinput({
            ...input,
            [e.target.name]:e.target.value
        })
    }
    console.log("wertyui")
    const submithandler = (e) =>{
        e.preventDefault()
        console.log(input)
        api.post(`/comment/${id}/`,input)
        .then((Response)=>{
            setinput(Response.data)
            console.log(Response.data)

        }).catch((error)=>{
            console.log(error)
        })
    }


    return (
        <>
        <h1>wertyui</h1>
        <form onSubmit={submithandler}>
            <input  name="usercomment"  type="text" onChange={inputhandel} placeholder="comment ...." /> 
            <button  type="submit" >send</button>
        </form>
        </>
    )
}