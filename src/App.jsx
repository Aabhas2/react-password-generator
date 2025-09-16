import React, { useCallback, useEffect, useRef, useState } from 'react'

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState(""); 
  const [copied, setCopied] = useState(false);

  // useRef hook 
  const passwordRef = useRef(null); 
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`" 
    
    for (let i = 1; i <= length;i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)


  }, [length,numAllowed,charAllowed,setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length,numAllowed,charAllowed, passwordGenerator])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 flex items-center justify-center p-4">
        <div className='w-full max-w-md backdrop-blur-sm bg-white/10 rounded-2xl p-8 shadow-2xl border border-white/10'>
          {/* Title */}
          <h1 className='text-3xl font-bold text-center bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg mb-8'>
            Password Generator
          </h1>

          {/* Password Display Container */}
          <div className='bg-white/5 rounded-xl overflow-hidden mb-8 border border-white/10'>
            <div className='flex items-center'>
              <input 
                type="text"
                value={password}
                className='flex-1 bg-transparent px-5 py-4 text-lg font-medium text-white/90 placeholder:text-white/30 focus:outline-none focus:bg-white/5 transition-colors duration-200'
                placeholder='Your password here'
                readOnly
                ref={passwordRef}
              />
              <button
                onClick={copyPasswordToClipboard}
                className={`h-full px-8 py-4 font-medium ${
                  copied 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : 'bg-blue-500 hover:bg-blue-600'
                } text-white transition-all duration-300 ease-in-out hover:scale-105 active:scale-95`}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Controls Container */}
          <div className='bg-black/20 rounded-xl border border-white/5 p-6'>
            {/* Length Control */}
            <div className='flex flex-col gap-6 mb-6'>
              <div className='flex items-center justify-between gap-4'>
                <div className='flex-1'>
                  <input
                    type="range"
                    min={6}
                    max={100}
                    value={length}
                    className='w-full h-2 accent-orange-500 bg-gray-700/50 rounded-lg appearance-none hover:accent-orange-400 transition-all'
                    onChange={(e) => {setLength(e.target.value)}}
                  />
                </div>
                <div className='bg-gray-700/30 px-4 py-2 rounded-lg'>
                  <span className='text-white/90 font-medium'>Length: {length}</span>
                </div>
              </div>

              {/* Checkboxes */}
              <div className='flex items-center justify-between gap-4'>
                <label className='flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer'>
                  <input 
                    type="checkbox"
                    defaultChecked={numAllowed}
                    id="numberInput"
                    onChange={() => {setNumAllowed((prev) => !prev)}}
                    className='w-5 h-5 rounded accent-orange-500 cursor-pointer'
                  />
                  <span className='text-base font-medium'>Numbers</span>
                </label>
                <label className='flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer'>
                  <input
                    type="checkbox" 
                    defaultChecked={charAllowed}
                    id="characterInput"
                    onChange={() => {setCharAllowed((prev) => !prev)}}
                    className='w-5 h-5 rounded accent-orange-500 cursor-pointer'
                  />
                  <span className='text-base font-medium'>Characters</span>
                </label>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}
export default App
