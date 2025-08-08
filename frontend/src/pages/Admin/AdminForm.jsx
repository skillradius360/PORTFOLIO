import { useEffect, useState } from 'react'
import adminLogo from "../../assets/adminLogo.png"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function AdminForm() {

  const [loginData, setLoginData] = useState({})
  const [username, setUserName] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()


  useEffect(()=>{
    (async()=>{
        const isCookiesThere = await axios.get("http://127.0.0.1:8787/admin/checkJWT",{withCredentials:true})
        console.log(isCookiesThere)
    })()
  },[])
  async function submitter() {

    try {
      const axiosData = await axios.post("http://127.0.0.1:8787/admin/login", {
        username,
        password
      },{withCredentials:true})
      navigate("/admin/AdminInterface")
    } catch (error) {
      console.error("failed to login for some failure from server!")
    }
    // console.log(axiosData)
  }

  return (
    <div className="min-h-screen px-6 py-4 flex justify-center items-center" style={{
      background: 'repeating-linear-gradient(90deg, #0f0f0f, #0f0f0f 1px, #111827 1px, #111827 4px)',
      color: '#ffa500',
      fontFamily: 'Courier New, monospace'
    }}>
      <div className='h-[24rem] w-82 border-4 border-solid border-orange-500 flex justify-center
      items-center rounded-2xl backdrop-blur-xl
      '>

        <form
          onSubmit={e => {
            e.preventDefault()
            submitter()
          }}
          className=' flex flex-col w-full h-full 
          justify-center gap-8
          items-center'>
          <img src={adminLogo} alt="" />
          <input placeholder='Enter username' onChange={(e) => setUserName(e.target.value)} value={username} type="text" name="" id="" className='h-10 border-2 border-orange-500 border-solid w-[90%] rounded-md px-2' />
          <input placeholder='Enter password' onChange={(e) => setPassword(e.target.value)} value={password} type="text" name="" id="" className='h-10 border-2 border-orange-500 border-solid w-[90%] rounded-md px-2' />
          <button type="submit" className='border-2 border-orange-500 border-solid w-1/4 rounded-md text-white'>Login</button>

        </form>
      </div>
    </div>
  )
}

export default AdminForm