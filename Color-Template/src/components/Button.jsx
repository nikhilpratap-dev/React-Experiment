function Button({color, setColor}) {
  return (
    <>
    
      <button onClick={()=>setColor(color)} className='justify-center rounded-2xl px-4 py-0.5 text-white' style={{backgroundColor:color}} >{color}</button>
    
    </>
  )
}

export default Button