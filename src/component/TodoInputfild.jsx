import React, { useState } from 'react'

const TodoInputfild = () => {
    const[color,setColor]=useState("")

  return (
    <div>
        <div className='input'>
            <div className='todo'>
        <input type='text' placeholder='Enter todo list' onChange={(e)=>setColor(e.target.value)}
         />
       
        </div>
        
        <div className='button'>
<button type="button" class="kk" >Add</button>

</div>
</div>
  <h1>{color}</h1>
    </div>
  )
}

export default TodoInputfild