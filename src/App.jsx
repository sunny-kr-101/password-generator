import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(5)
  const [num, setNum] = useState(false)
  const [specchar, setSpecchar] = useState(false)
  const [password, setPassword] = useState("")


  //ref hook
  const passref = useRef(null)

  let passgenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (num) str += "0123456789";
    if (specchar) str += "@$&*!#-_";
    for (let i = 1; i <= length; i++) {
      let random = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(random)
      setPassword(pass)

    }

  }, [length, num, specchar, setPassword])
  useEffect(() => { passgenerator() }, [length, num, specchar])
  let copypass = useCallback(() => {
    passref.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])





  return (
    <>
      < h1 className=" text-2xl ">Password Generater</h1>
      <div className='w-full  h-12 bg-pink-200 max-w-md mx-auto shadow-md rounded-lg '>

        <div>
          <input type="text" ref={passref} onClick={copypass} value={password} name="" id="" placeholder='password' readOnly className='text-red-600 outline-none w-full py-1 px-3 text-2xl' />
          <br /><br /> <button onClick={copypass} >copy</button>
        </div>
        <br />
        <div className='text-3xl '>

          <input type="range" min={5} max={10} value={length} id='range' className='cursor-pointer' onChange={(e) => { setLength(e.target.value) }} />
          <label htmlFor="range">Length:{length}</label>
          <br />
          <label htmlFor="numberinput">Number:</label>
          <input type="checkbox" name="" id="numberinput" defaultChecked={num} onChange={() => { setNum((prev) => !prev) }} className='cursor-pointer' />

          <br /><label htmlFor="charinput">specchar:</label>
          <input type="checkbox" name="" id="charinput" defaultChecked={specchar} onChange={() => { setSpecchar((prev) => !prev) }} className='cursor-pointer' />
        </div>
      </div>

    </>
  )
}

export default App
