import React, { useEffect, useState } from 'react'
import Chart from './Chart'
const TodoInputfild = () => {
  const [date,setDate] = useState("");
  const [input,setInput] = useState("");
  const [todos,setTodos] = useState ([])
  const[editId,setEditId] = useState(null);
  
    const getDate = () => {
  const dt = new Date();

  const date = dt.getDate();

  const month = dt.toLocaleDateString("en-IN", {
    month: "long",
  });

  const weekday = dt.toLocaleDateString("en-IN", {
    weekday: "long",
  });

  // Hours and Minutes
  const time = dt.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit", // optional
  });

  const todayDate = {
    date: date,
    month: month,
    weekday: weekday,
    time: time,
  };

  setDate(todayDate);
};
useEffect(()=>{
getDate();

},[])
const handleInput = (e)=> {
  console.log(e.target.value);
  setInput(e.target.value)
}
const addTodo = () =>{
  if(input === "") return;
const id = crypto.randomUUID()
const data ={
  id:id,
  text:input,
  completed:false
}
console.log(data)
setInput("")
setTodos([...todos,data])
}
const deletetodo =(id)=>{
const filterData = todos.filter((curTodo,i)=>{
  return id !== curTodo.id
})
setTodos(filterData)
}
const handleEdit = (id) =>{
setEditId(id)
}
const handleUpdate = (e,id)=>{
  let upd = todos.map((curItem,i)=>{
    return curItem.id == id ? {...curItem,text:e.target.value}:curItem
  })
  
  setTodos(upd)
  
}
const handleSave =()=>{
  setEditId(null)
}
const checkTodo = (id)=>{
  let checked = todos.map((curItem,i)=>{
    return curItem.id === id ? {...curItem,completed:!curItem.completed}:curItem
  }) 
  
  setTodos(checked)
}
let total = todos.length;
let completedTask = todos.filter((curTodo)=>curTodo.completed).length;



  return (
    <div className='containe'>
       <div className="heade">
        <div className="date">
    {date.date}, {date.month}
    <div>{date.weekday}</div>
    <div>{date.time}</div>
        </div>
        <div className="status">
         <Chart total={total} completedTask={completedTask}/>
        </div>
        
       </div>
<div className="todo-container">
          <div className="search-bar">
            <input type='text' className='uu' placeholder='Enter your todo...'value={input} onChange={(e)=>handleInput(e)}/>
            <button className='ghugh' onClick={addTodo}>Add</button>
          </div>
          
          <div >
{todos.length > 0 ?
todos.map((curItem,i)=>{
  return(

    <div className="todos">
      <input type='checkbox' className='' onClick={()=>checkTodo(curItem.id)}/>
      {curItem.id === editId ? <input type='text' 
      value={curItem.text} onChange={(e)=>handleUpdate(e,curItem.id)}/> : <div>{curItem.text}</div>}
      {/* </div> */}
      <div>

        
        {curItem.id === editId ? <button onClick={handleSave}>Save</button> :
         <button onClick={()=>handleEdit(curItem.id)}>Edit</button>}
        
         <button onClick={()=>deletetodo(curItem.id)}>Delete</button>
         </div>
      
     </div>
  )

  
})

: ""}
          </div>
        </div>

    </div>
  )
}

export default TodoInputfild