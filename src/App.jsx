import React, {useEffect, useState} from 'react'
import './App.css'
import axios from 'axios';

const   App = ()=> {

  const [UserData, setUserData] = useState([])

  const[index, setIndex] = useState(1)
  const getdata= async() => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
     setUserData(response.data)
  }

  useEffect(function(){
    getdata()

  }, [index])

  let printuserData = <h3 className='text-grey-400'>No User available</h3>

  if(UserData.length>0){
    printuserData = UserData.map(function(elem, idx) {

      return <div key={idx}>
        <a href={elem.url} target='_black' >
          <div className='h-60 w-64 bg-white overflow-hidden rounded-xl'>
        <img className='h-full object-cover w-full' src={elem.download_url} alt="" />
      </div>
      <h2 className='!text-white font-bold text-lg'>{elem.author}</h2>
        </a>
      </div>
    })
  }

 return (   
  <div className="fixed inset-0 min-h-screen w-screen overflow-x-hidden bg-black text-white">
    

    {/* <button
      onClick={getdata}
      className="m-0 m-5 block rounded-md bg-green-500 px-5 py-3 text-white"
    >
      Get Data
    </button> */}

    <div className="flex flex-wrap items-start gap-4 p-2">
      {printuserData}
    </div>

<div className='flex justify-center items-center p-4 gap-20'>
  <button className='bg-amber-400 text-black rounded px-4 py-2 font-sm cursor-pointer active:scale-95'
  onClick={() => {
      if(index>1){
        setIndex(index-1)
      }
  }} 
  >Prev</button>
  <h1 className=' fixed text-bold text-white text-4xl p-4'>{index}</h1>

  <button className='bg-amber-400 text-black rounded px-4 py-2 font--sm cursor-pointer active:scale-95' 
  onClick={() => {
      
        setIndex(index+1)
      
      

  }} 
  >Next</button>

</div>
  </div>
);
}

export default App