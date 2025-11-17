import React from 'react'

const CommonHeading = (props) => {
  return (
    <div>
     <center>
         <h1 className='bg-slate-300 text-5xl'>{props.name}</h1>
        </center>
        
    </div>
  )
}

export default CommonHeading    