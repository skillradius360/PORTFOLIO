import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from "axios"

function AdminPage() {

    const [loading, setLoading] = useState(false);
    const [login, setLogin] = useState(false);

    useEffect(() => {
        async () => {
            try {
                const isUserValid = await axios.get("/admin/checkJWT");
                if (!isUserValid.username && !isUserValid.password) {
                    setLogin(true)
                    setLoading(true)
                }
                else {
                    setLoading(false)
                    setLogin(false)
                }
            } catch (error) {
                console.error("cookie error or not logged in!")
            }

        }
    }, [])

      
        if(login){
            async()=>{
         try {
          const fetchedData = await axios.get("https://backend.syncmaster420l.workers.dev/getData",{
            headers:{
              "Content-Type":"application-json"
            },
            withCredentials:true
          })
          if(Array.isArray(fetchedData.data) ){
            setLoading(true)
            setData(fetchedData.data)
          }
          else{
            setLoading(false)
          }
          
            console.log(data)
         } catch (error) {
          console.error(error)
         }
        }
    }
     
    return (
        <div className="min-h-screen " style={{
            background: 'repeating-linear-gradient(90deg, #0f0f0f, #0f0f0f 1px, #111827 1px, #111827 4px)',
            color: '#ffa500',
            fontFamily: 'Courier New, monospace'
        }}>
            <div className='p-4'>

                <section className='w-full ' >

                    <nav className="flex w-full border-2 
            text-xl justify-between
            border-dashed px-2">
                        <span className='text-2xl text-green-500'>ADMIN PAGE</span>
                        <ul className='flex gap-4'>
                            <li><Link to="/">HOME</Link></li>
                            <li><p>admin</p>
                            </li>
                        </ul>
                    </nav>
                </section>

                <section>
                    <div>
                        <div>

                        </div>
                        <img src="#" alt="" />
                    </div>
                </section>
                <button>add post</button>
                <button>delete post

                </button>
            </div>
        </div>
    )
}

export default AdminPage