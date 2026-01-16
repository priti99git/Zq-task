import React, {} from 'react'

const MusicCard = ({Songs}) => {
  
  return (
   
    <>

    <div className='grid grid-cols-2 gap-4'>
    {Songs.map((x)=>
      // const {id,name,image,artist,albumName,genre,description,songEnd}=x;
    
    <div key={x.id}>
    <div className='flex justify-center items-center'> 
    <div className=' m-3 p-4 border-2 rounded border-gray-200/30 shadow-lg bg-neutral-800 '>
      <h4 className='flex justify-center m-4 font-semibold text-green-300'>{x.name}</h4>
      <img className='flex flex-wrap justify-center m-2 p-2 w-20vh h-20vh' src={x.image} alt='image'></img>
     < h4 className='mt-2 font-bold text-green-300/70'>Name: {x.name}</h4>
     < h4 className='mt-2 font-bold text-green-300/70'>By: {x.artist}</h4>
      <h4 className='mt-2 font-medium text-green-300/70'>Album: {x.albumName}</h4>
      <h4 className='mt-2 font-medium text-green-300/70'>Genre: {x.genre}</h4>
    <p className='m-2 p-3 font-medium text-green-300/40'>{x.description} </p>
    <div className='justify-center flex'>
      <button className='px-2 py-1 bg-emerald-800 hover:bg-emerald-900 text-white hover:white-500/40 border-2 rounded-lg border-amber-50'>Play</button>
    </div>
    <div className='flex justify-between'>
    <span className='p-2 text-xl text-emerald-300'>0:00</span>
    <hr className='mt-5 w-full border-b-2 border-b-emerald-600  h-1'></hr>
    {/* <div className='mb-4 w-full h-1 border-amber-400 my-4 border-2'></div> */}
    <span className='p-2 text-xl text-emerald-300'>{x.songEnd}</span>
    </div>
    </div>
    </div>
     </div>
    
      )
      }
  </div> 
     
    </>
  )
}

export default MusicCard
