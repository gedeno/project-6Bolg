import { useState } from 'react'
import { Homepage } from './components/home'
import RegisterPage from './authPages/RegisterPage'
import { BrowserRouter, Route ,Routes } from 'react-router-dom'
import { LoginPage } from './authPages/LoginPage'
import { BlogPost } from './components/BlogPost'
import { Comment_post } from './components/Comment'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path= '/login' element = {<LoginPage/>} />
          <Route path='/register' element = {<RegisterPage/>}/>
          <Route path='/home'  element = {<Homepage/>} />
          <Route path= '/blogpost' element = {<BlogPost/>} />
          <Route path = '/comment/:id' element={<Comment_post/>} />
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
