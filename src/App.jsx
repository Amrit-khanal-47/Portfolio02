import { useState } from 'react'
import NabBar from './Components/NabBar'
import HeroSection from './Components/HeroSection'  
import Icons from './Components/Icons'
import Skill from './Components/Skill'
import Footer from './Components/Footer'
import About from './Components/About'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <NabBar/>
      <HeroSection/>
      <Icons/>
      <Skill/>
      <About/>
      <Footer/>
    </div>
    </>
  )
}

export default App
