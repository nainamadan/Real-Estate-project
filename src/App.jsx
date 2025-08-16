import React from 'react'
import Header from './Components/Header'
import About from './Components/About'
import Projects from './Components/Projects'
import Testimonials from './Components/Testimonials'
import Contact from './Components/Contact'
// importing react toastify to get the message while submitting the form
import { ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Footer from './Components/Footer'
const App = (props) => {
  return (
    <div className='w-full overflow-hidden'>
       
       <ToastContainer/>
       <Header /> 
     {/* mouting about */}
     <About/>
     <Projects />
     <Testimonials/>
     <Contact />
     <Footer/>
    </div>
  )
}

export default App
