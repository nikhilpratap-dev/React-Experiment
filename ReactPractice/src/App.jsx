import { useState } from 'react'
import ColorButton from './components/ColorButton.jsx'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

 

  return (
    <>
     <ColorButton/>
    </>
  )
}

export default App
