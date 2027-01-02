import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
    <h1 className='bg-green-400 text-black p-6  rounded-xl'>Tailwind test</h1>
    <Card username="Akarsh" text="hello"/>
    <Card username="hello" />
 
    </>
  )
}

export default App
