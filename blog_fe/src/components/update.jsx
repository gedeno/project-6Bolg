import api from "../authPages/api";
import { useState } from "react";
import { Navigate ,useNavigate } from "react-router-dom";

export const PostUpdata  = ({item}) =>{
    const [postData , setpostData ] = useState({})
    const [editpost , seteditpost] = useState(false)

    const formsubmithandler =(e) => {
        e.preventDefault();
        const fd= new FormData()
        fd.append('discription', postData.discription )
        fd.append('image', postData.image)
        api.patch(`/update/${item.id}/`, fd)
        .then((Response)=>{
            console.log(Response.data)
            navigate('/home')
            seteditpost(false)
        }).catch((error)=>{
            console.log(error)
        }) }
    const inputChangehendler = (e) =>{
        setpostData({
            ...postData,
            [e.target.name]:e.target.value
        })
    }
    const inputImagehandler = (e) => {
        setpostData({
            ...postData,
            [e.target.name]:e.target.files[0]
        })
    }
    const deletecomp = () => {
        api.delete(`/update/${item.id}/`)
        .then((res)=>{
            console.log(res.data)

        })

    }
    return(
        <>
        <h1>hellow</h1>
        {
        editpost?
            <div style={{backgroundColor:'black',margin:"20px"}}>
            <form action="" onSubmit={formsubmithandler}>
                <label >discription:</label>
                <input  type="text" name="discription" id="" onChange={inputChangehendler} /><br />
                <label >imag</label>
                <input type="file" name="image" id="" onChange={inputImagehandler} /><br />
                <button type="submit">update</button>
                
            </form>
            </div>
            :
            <div style={{backgroundColor:'black',margin:"20px"}}>
                <img style={{width:'100px'}} src={item.image} alt="wertyu" />,
                <h1>discription:{item.discription}</h1>
                <button onClick={()=>seteditpost(true)}>edit</button>
                <button onClick={deletecomp}>delete</button>
            </div>
        }
        </>
    )
}