import React, { useState } from 'react'

const Search = ({handleSearch}) => {
  const [search,setSearch]=useState("")

  const handleSearched=(e)=>{
    const value=e.target.value
    setSearch(value)
    console.log(search);
    handleSearch(value)
    
  }
  return (
   <>
   <div className='m-2 p-1'>
   <div className='mx-50 p-1 flex rounded-2xl border-gray-500 justify-center border-2'>
    <input type='text' placeholder='search'value={search} onChange={handleSearched}></input>

   </div>
   </div>
   </>
  )
}

export default Search
