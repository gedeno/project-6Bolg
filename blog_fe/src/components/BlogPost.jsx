import api from "../authPages/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PostUpdata } from "./update";

export const BlogPost = () =>{
    const [formdata , setFormdata ] = useState({ discription: "", image: null })
    const inputChangehandler = (e) => {
        setFormdata((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }
    const fileChangehandler = (e) => {
        const file = e.target.files?.[0] ?? null
        setFormdata((prev) => ({
            ...prev,
            [e.target.name]: file
        }))
    }
    const navigate = useNavigate()

    const formsubmithandler = (e) =>{
        e.preventDefault();
        const fd= new FormData()
        fd.append('discription', formdata.discription )
        fd.append('image', formdata.image)
        api.post('/posts/', fd)
        .then((Response)=>{
            console.log(Response.data)
            setFormdata({ discription: "", image: null })
            navigate('/home')
        }).catch((error)=>{
            console.log(error)
        }) }

        const [postdata , setpostdata ] = useState([])
        useEffect(()=>{
            api.get('/Userpost/')
            .then((response)=>{
                setpostdata(response.data)
            }).catch((error)=>{
                console.log(error)
            })
        },[])

    return(
        <>
        {
        postdata.map((item )=>(
            <div key={item.id}>
            < PostUpdata item={item} />
            </div>
        ))

        }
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
