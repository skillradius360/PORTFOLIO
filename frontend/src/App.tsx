import { useEffect, useState } from 'react';
import Share from "./components/Share"
import axios from 'axios';
import Loader from "./components/Loader"
import dp from "./assets/dp.jpeg" 

export default function Portfolio() {

  interface newPost {
    id?:string
  title: string
  header: string
  url: string
  imgUrl: string// base64 string or remote URL
}
  const [data,setData]= useState<newPost[]>([])
  const [loading,setLoading]= useState<boolean>(false)

  useEffect(()=>{
    (async()=>{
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
  )()
  },[loading])
  return (
    <div className="min-h-screen px-6 py-4" style={{
      background: 'repeating-linear-gradient(90deg, #0f0f0f, #0f0f0f 1px, #111827 1px, #111827 4px)',
      color: '#ffa500',
      fontFamily: 'Courier New, monospace'
    }}>
      <header className="flex flex-col items-center text-center py-10">
        <img
          src={dp}
          alt="Profile"
          loading='lazy'
          className="w-48 h-48 rounded-full
           object-cover border-4 border-orange-500 mb-6 shadow-lg"
        />
        <h1 className="text-4xl font-extrabold text-orange-100 tracking-wide">Dipayan Chowdhury</h1>
        <p className="text-orange-300 mt-2 text-lg">Student, Explorer,WebDev,ML </p>
        <p className="text-orange-300">Kolkata,India</p>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Intro Section */}
        <section className="mb-12 px-4 sm:px-0">
          <h2 className="text-3xl font-bold border-b border-orange-500 pb-2 mb-4">About Me</h2>
          <p className="text-orange-300 text-md leading-relaxed">
            I'm Dipayan, a developer with a passion for web standards, accessibility, and responsive design. I've worked
            extensively in backend architecture and love building performant, scalable UI systems. 
            I believe in crafting experiences that make the web better for everyone.
            Moreover I am also a machine learning enthusiast who likes to play with data and also make use out of it.
          </p>
        </section>

    <section className='mb-6 px-4 sm:px-0'>
    <h2 className='text-3xl font-bold border-b border-solid border-orange-500'>Find Me At</h2>

    <div>

<Share TwitterLink='https://www.twitter.com/skillradius360'
GitHubLink='https://www.github.com/skillradius360'
InstaLink='https://www.instagram.com/dipayanchowdhury007'
/>

    </div>

    </section>

        {/* Posts Section */}
        <section className="px-4 sm:px-0">
          <h2 className="text-3xl font-bold border-b border-orange-500 pb-2 mb-4">Latest Posts</h2>
          <div className="space-y-8 flex flex-col justify-center items-center">
            {
  Array.isArray(data) && data.length>0 ? (
    data.map((post) => (
      <div key={post.id} className="border-l-4 border-orange-500 pl-4 mb-4 flex justify-between px-10 ">

        <div className='w-1/2'>
        <p className="text-sm text-orange-400">Project #{post.id}</p>
        <h3 className="text-lg font-semibold mt-1 text-orange-100">{post.title || "Untitled Project"}</h3>
        <h3 className="text-sm font-semibold mt-1 text-orange-100 text-wrap">{post.header || "Untitled Project"}</h3>
        <p>
          <a href={post.url} target='_blank'>Click Here!</a>
        </p>
        </div>

        <div className='h-1/2 w-1/2  '>
        <img src={post.imgUrl} alt="" className='object-fill h-1/2 '/>
        </div>

      </div>
    ))
  ) : (
    <Loader/>
  )
}

          </div>
        </section>
      </main>
    </div>
  );
}
