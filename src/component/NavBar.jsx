import React, { useEffect, useState } from 'react'
import Songs from './SongsApi'
import MusicCard from './MusicCard';

const NavBar = ({Songs}) => {
  const uniqueSongs=[...new Set(Songs.map((curr)=>curr.genre)),"All"]
  // console.log(uniqueSongs,"uniq");
  
  const [uniqueNav, setUniqueNav] = useState(uniqueSongs);

  const [filter, setFilter] = useState("");
  const [filteredSongs, setFilteredSongs] = useState([]);

  function filterItem() {
    if (filter=="" || filter==="All") { // Checks for "", null, undefined, or any falsy value
      setFilteredSongs(Songs)
      ; // If no filter, return all songs
    }else{
    const updatedList = Songs.filter((curr) => curr.genre === filter);
    setFilteredSongs(updatedList)
    return updatedList;
    }
  }


  useEffect(()=> {
    filterItem()
  },[filter,Songs])

  return (
  <>
   <div className='p-2 m-3 '>
   <div className='flex justify-center'>
    <h1 className='font-bold text-4xl text-emerald-600'>Music Recs</h1>
     </div>
     <div className='flex justify-center'>
     <h2 className='font-bold text-3xl text-emerald-500 '>What's Your Mood?
      </h2></div>

      <nav className=' m-2 grid grid-cols-5 gap-2'>
      {
        uniqueNav.map((currEle)=> {return <button className='p-2 m-3 border-2 border-gray-600 rounded-2xl hover:bg-green-700 bg-emerald-500' onClick={()=>setFilter(currEle)}>{currEle}</button>
          })
        
       
      }
      </nav>

            {/* <button className='p-2 m-3 border-2 border-gray-600 rounded-2xl hover:bg-green-700 bg-emerald-500' onClick={()=>setFilter("Pop")}>Pop</button>
            <button className='p-2 m-3 border-2 border-gray-600 rounded-2xl hover:bg-green-700 bg-emerald-500'onClick={()=>setFilter("Dance")} >Dance</button>
            <button className='p-2 m-3 border-2 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700' onClick={()=>setFilter("Sad")}>Sad</button>
            <button className='p-2 m-3 border-2 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700'onClick={()=>setFilter("R&B")} >R&B</button>
            <button className='p-2 border-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700' onClick={()=>setFilter("Romantic")}>Romantic</button>
            <button className=' p-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700 border-2'onClick={()=>setFilter()} >All</button> */}
         
          </div>

          <div>

        {/* Render the filtered songs */}
        {/* <ul>
          {filteredSongs.length > 0 ? (
            filteredSongs.map((song, index) => (
              <li key={index}>
                {song.name} - {song.genre}
              </li>
            ))
          ) : (
            <li>No songs found for this genre.</li>
          )}
        </ul> */}

        <MusicCard Songs={filteredSongs} />
        {/* {console.log(filteredSongs,"filteredSongs")} */}
      </div>
         
         
         </>
  )
}

export default NavBar
