import api from "../authPages/api";
import { useState ,useEffect } from "react";
import { Link } from "react-router-dom";

export const Likes_manage = ({item}) => {
    const [likes , setlikes] = useState(null)
    const [counts , setcounts] = useState(0)
    const likehandler = () =>{
        api({
            method: 'like', // Axios works with either uppercase or lowercase strings
            url: `/update/${item.id}/`,
        })
        .then((res)=>{
            console.log(res.data)
            
            setlikes(res.data.like)
        })
    }

    useEffect(()=>{
        api({
            method: 'likescount',
            url: `/update/${item.id}/`,
        }).then((res)=>{
            setlikes(res.data.like)
            console.log(res.data.like)
        })
    },[])

    return(
    <div style={{backgroundColor:'black',margin:"20px"}}>
        <img style={{width:'100px'}} src={item.image} alt="wertyu" />,
        <h1>discription:{item.discription}</h1>
        <button><Link to={`/comment/${item.id}`}>comment</Link></button>
        <button onClick={likehandler}>like {likes}</button>
        

    </div>
    )
}