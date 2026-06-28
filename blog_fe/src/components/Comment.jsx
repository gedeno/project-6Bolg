import api from "../authPages/api";
import { useEffect, useState } from "react";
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
    const naviget = useNavigate()
    const submithandler = (e) =>{
        e.preventDefault()
        console.log(input)
        api.post(`/comment/${id}/`,input)
        .then((Response)=>{
            setinput(Response.data)
            console.log(Response.data)
            naviget('/home')

        }).catch((error)=>{
            console.log(error)
        })
    }

    const [comments , setcomments] = useState([])
    useEffect(() => {
        api.get(`/comment/${id}`)
        .then((response) =>{
            setcomments(response.data)
            console.log(response.data)
        })
    },[])

    return (
        <>
        <h1>coments</h1>
        <div>
            {
                comments.map((item) => (
                    <div style={{backgroundColor:"red"}}>
                        <p>{item.owner} <h1>{item.usercomment}</h1></p>
                    </div> 
                ))
            }
        </div>
        <form onSubmit={submithandler}>
            <input  name="usercomment"  type="text" onChange={inputhandel} placeholder="comment ...." /> 
            <button  type="submit" >send</button>
        </form>
        </>
    )
}