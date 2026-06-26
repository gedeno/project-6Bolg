import api from "../authPages/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const BlogPost = () =>{
    const [formdata , setFormdata ] = useState({})
    const inputChangehandler = (e) => {
        console.log(formdata)
        
        setFormdata(
        {
            ...formdata,
            [e.target.name]:e.target.value
        }
        )
    }
    const fileChangehandler = (e) => {
        
        console.log(formdata)
        setFormdata(
        {
            ...formdata,
            [e.target.name]:e.target.files[0]
        }
        )
    }
    const navigate = useNavigate()

    const formsubmithandler = (e) =>{
        e.preventDefault();
        const fd= new FormData()
        fd.append('discription', formdata.discription )
        fd.append('image',formdata.image)
        api.post('/posts/',fd)
        .then((Response)=>{
            console.log(Response.data)        
        }).catch((error)=>{
            console.log(error)
        })
    }
    return(
        <>
        <form action="" onSubmit={formsubmithandler}>
            <label >discription:</label>
            <input type="text" name="discription" id="" onChange={inputChangehandler} /><br />
            <label >imag</label>
            <input type="file" name="image" id="" onChange={fileChangehandler} /><br />
            <button type="submit">submit</button>

        </form>
        </>
    )

}
