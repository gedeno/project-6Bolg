import { useState } from 'react'
import { Homepage } from './components/home'
import RegisterPage from './authPages/RegisterPage'
import { BrowserRouter, Route ,Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouther>
        <Routes>
          <Route path='/Register'><RegisterPage/> </Route>
          <Route path='/' ><Homepage/></Route>
        </Routes>
      </BrowserRouther>
    </>
  )
}

export default App
