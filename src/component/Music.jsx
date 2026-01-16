import React,{} from 'react'
import MusicCard from './MusicCard'
import NavBar from './NavBar';
import Songs from "./SongsApi"
import PaginationComp from './PaginationComp';

const Music = ({Songs}) => {
  return (
    <>
{Songs[0].name}

<div className='flex justify-center'> 
  <div>
    <h1 className='font-bold text-green-300'>Music Recs</h1>
     </div>
  <div>
     <h2 className='font-bold text-green-400 '>What's Your Mood?
      </h2></div>
   
    {/* <NavBar /> */}
    {/* <MusicCard Songs={Songs} /> */}
         </div>   
   
    </>
  )
}

export default Music
