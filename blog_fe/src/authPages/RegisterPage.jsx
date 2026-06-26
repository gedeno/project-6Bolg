import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom"
import api from "./api";
import { ACCESS_TOKEN,REFRESH_TOKEN } from "./constants";
import axios from "axios";

export default function RegisterPage(){
    const [fromData, setFormData] = useState({})
    const [error ,setError ] = useState("")
    const [success , setSuccess ] = useState("")
    
    const inputChangeHandler = (e) =>{
        setFormData({
            ...fromData,
            [e.target.name ] :e.target.value
        })
    }
    const navigate = useNavigate()

    const formsubmitHandler = (e) => {
        e.preventDefault()
        axios.post('http://127.0.0.1:8000/Register/',fromData)
        .then((response) => {
            setSuccess('account reated in successfully!!!  go to login page')
            setTimeout(()=> navigate('/login'),2000)
            console.log(response.data)
        })
        .catch((error) => {
            setError("Registration is failed")
            console.log(error)
        })
    }
    return(
        <>
        <form onSubmit={formsubmitHandler} action="">
            <label htmlFor="" >username :</label>
            <input name="username" type="text" onChange={inputChangeHandler} /><br />
            <label htmlFor="">password :</label>
            <input name="password" type="text" onChange={inputChangeHandler} /><br />
            <button type="submit ">submit</button>
        </form>
        </>
    )
} 
