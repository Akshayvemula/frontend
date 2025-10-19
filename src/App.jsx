
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'

import Navbar from './components/Navbar'


function App() {


  return (

   <div>
    <div>
      <Navbar/>
    </div>
    <Routes>
      <Route path='/' element={<Home/>} />
      
    </Routes>
   </div>

  )
}

export default App
