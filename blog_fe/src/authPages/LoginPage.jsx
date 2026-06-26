import { useState } from "react";
import api from "./api";
import { ACCESS_TOKEN,REFRESH_TOKEN } from "./constants";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export function LoginPage(){
    const [formData , setFormData] = useState({})
    const [error , setError ] = useState("")

    const inputChangeHandler = (e) =>{
        setFormData ({
            ...formData,
            [e.target.name] : e.target.value
        })
    }
    const navigate = useNavigate();
    const fromSubmitHandler = (e) =>{
        e.preventDefault()
        api.post('/api/token/',formData)
        .then((response)=>{
            console.log(response.data)
            localStorage.setItem(ACCESS_TOKEN,response.data.access)
            localStorage.setItem(REFRESH_TOKEN,response.data.refresh)
            navigate('/home')
        }).catch((error)=>{
            setError('some error are happen')
            console.log(error)
        })
    }

    return (
        <form onSubmit={fromSubmitHandler} action="">
            <label htmlFor="" >username :</label>
            <input name="username" type="text" onChange={inputChangeHandler} /><br />
            <label htmlFor="">password :</label>
            <input name="password" type="text" onChange={inputChangeHandler} /><br />
            <button type="submit ">submit</button>
        </form>
    )

}