import { useState ,useEffect } from "react"
import api from "../authPages/api"
import { useNavigate , Link} from "react-router-dom"

export const Homepage = () =>{
    const [posts , setPosts] = useState([])
    useEffect(()=>{
        api.get('/postlist/')
        .then((response) => {
            setPosts(response.data)
            console.log(response.data)
        }).catch((error)=>{
            console.log(error)
        })
    },[])
    const navigate = useNavigate() 
    const coments =()=>{
        navigate('/comment/:')
    }

    return (
        <>
        <h1>well come to home page</h1>
        {
        posts.map((item)=>(
            <div style={{backgroundColor:'black',margin:"20px"}}>
                <img style={{width:'100px'}} src={item.image} alt="wertyu" />,
                <h1>discription:{item.discription}</h1>
                <Link to={`/comment/${item.id}`}>comment</Link>
            </div>
             
        ))
        }
        </>
    )

}