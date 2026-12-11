import React, { useState } from 'react'
import Button from './Button'

function ColorButton() {
  const [color, setColor]=useState("olive")
   return (
    <>
     <div className='w-full h-screen duration-200' style={{backgroundColor:color}}>
     

     <div className='flex justify-center'>
      <div className='fixed flex flex-wrap bg-white justify-center bottom-20   rounded-3xl px-5 py-3 gap-3'> 
        <Button color='Red' setColor={setColor}/>
        <Button color='Green' setColor={setColor}/>
        <Button color='Blue' setColor={setColor}/>
        <Button color='Purple' setColor={setColor}/>
        <Button color='Black' setColor={setColor}/>
        <Button color='Brown' setColor={setColor}/>
        <Button color='Orange' setColor={setColor}/>
        <Button color='Pink' setColor={setColor}/>
        <Button color='Yellow' setColor={setColor}/>
      </div>
     </div>
     </div>
    </>
    
    
  )
}

export default ColorButton