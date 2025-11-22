import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  let getData = async () => {
    let response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
    setUserData(response.data)
  }

  useEffect(() => {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-100 text-2xl'>Loading data...</h3>
  if (userData.length > 0) {
    printUserData = userData.map((elem, index) => {

      return <div key={index}>
        <Card elem={elem}/>
      </div>

    })
  }


  return (
    <div className='bg-black h-screen text-white overflow-auto flex flex-col items-center'>
      <Navbar/>
      {/* <h1 className='text-6xl fixed'>{index}</h1> */}
      <div className="flex flex-wrap gap-10 p-15 justify-center items-center  h-[90vh] overflow-auto will-change-transform">
        {printUserData}
      </div>

      <div className='flex justify-center items-center gap-8 py-5 bg-black'>
        <button
          onClick={() => {
            if (index>1) {
              setIndex(index-1)
              setUserData([])
            }
          }}
          style={{opacity: index==1? 0.5 : 1}}
          className='bg-amber-500 text-black text-sm py-3 px-8 rounded cursor-pointer font-bold active:scale-95'>
          Prev
        </button>
        <h4>page {index}</h4>
        <button
          onClick={() => {
              setIndex(index+1)
              setUserData([])
          }}
          className='bg-amber-500 text-black text-sm py-3 px-8 rounded cursor-pointer font-bold active:scale-95'>
          Next
        </button>
      </div>

    </div>
  )
}

export default App