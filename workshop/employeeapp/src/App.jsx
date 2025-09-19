import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Add from './components/Add'
import Veiw from './components/Veiw'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/Add' element={<Add/>}/>
      <Route path='/View' element={<Veiw/>}/>
    </Routes>
      <NavBar></NavBar>
    </>
  )
}

export default App
