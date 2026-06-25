import { useState } from 'react'
import { Homepage } from './components/home'
import RegisterPage from './authPages/RegisterPage'
import { BrowserRouter, Route ,Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <><h1>hellow</h1>
    <div>well come</div>
      <BrowserRouther>
        <Routes>
          <Route path='/Register'><RegisterPage/> </Route>
          <Route path='/home' ><Homepage/></Route>
        </Routes>
      </BrowserRouther>
      
    </>
  )
}

export default App
