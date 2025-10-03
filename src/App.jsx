
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './assets/Pages/Home'
import Navbar from './Components/Navbar'
import About from './assets/Pages/About'
import Footer from './Components/Footer'
import Services from './assets/Pages/Services'
import Work from './assets/Pages/Work'
import Contact from './assets/Pages/Contact'

function App() {
 

  return (
    <>
    <Navbar/>
     <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>} />
    <Route path='/services' element={<Services/>} />
    <Route path='/work' element={<Work/>} />.
    <Route path='/contact' element={<Contact/>} />


     </Routes>
     <Footer/>
    </>
  )
}

export default App
