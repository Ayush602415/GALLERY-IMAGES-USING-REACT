import React, { useEffect, useState } from 'react'
import axios from 'axios'
function App() {
  const [userdata,setUserdata] = useState([])
  const [index,setIndex] = useState(1)
 async function getdata(data){
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setUserdata(response.data)
  }

  useEffect(()=>{
    getdata()
  },[index])

  let printuserdata = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading....</h3>
  if(userdata.length>0){
    printuserdata = userdata.map(function(elem,idx){
      return <a href={elem.url}>
        <div key={idx}>
        <div className='h-40 w-44 bg-white overflow-hidden'>
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
      </div>
      <h2 className='font-bold text-lg'>{elem.author}</h2>
      </div>
      </a>
    })
  }
  return (
    <div className='bg-black h-screen p-4 text-white overflow-auto'>
      <img className='h-40 rounded-4xl p-6' src="https://onlinegallery.art/images/blog/istock-1258877897.jpg?resolution=630x0&quality=85&type=webp" alt="" />
        <h1 className='flex items-center justify-center font-bold text-6xl  text-white mb-40'>📸GALLERY-IMAGES</h1>
      <div className='flex flex-wrap gap-7 mt-5'>
      {printuserdata}
      </div>
      <div className='flex justify-center gap-5 items-center'>
        <button
        style={{opacity: index===1 ?0.5: 1}}
        className='bg-amber-400 font-semibold text-black px-4 py-2 active:scale-95 cursor-pointer rounded'
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
          }
        }}>Prev</button>
        <h2>Page-{index}</h2>
        <button className='bg-amber-400 font-semibold text-black px-4 py-2 active:scale-95 cursor-pointer rounded'
        onClick={()=>{
          setIndex(index+1)
        }}>Next</button>

      </div>
    </div>
  )
}

export default App