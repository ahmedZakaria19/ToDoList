import './App.css';
import { useState,useRef } from 'react';
function App() {
const [listTasks, setListTasks] = useState([]);
const inputTask = useRef();

const handelAddTask=()=>{
  const task=inputTask.current.value;
  const newTask={task,complete:false};
  setListTasks([...listTasks,newTask]);
  inputTask.current.value="";
}
const handelDoneTask=(index)=>{
  const tasks=[...listTasks];
  tasks[index].complete=!tasks[index].complete;
  setListTasks(tasks);
}
const handelDeleteItem=(index)=>{
  const tasks=[...listTasks];
  tasks.splice(index,1);
  setListTasks(tasks);
}
  return (
    <div className="App">
      <div className='container'>
        <h2>ToDoList</h2>
        <ul>
          {listTasks.map(({task,complete},index)=>{
            return( 
              <div className='item'>
                <li key={index} onClick={()=>handelDoneTask(index)} className={complete?'done':""}>{task}</li>
                <span onClick={()=>handelDeleteItem(index)}>❌</span>
              </div>
          )
          })}
        </ul>
        <input ref={inputTask} type="text" placeholder='Add Task'></input>
        <button onClick={handelAddTask}>Add</button>
      </div>
    </div>
  );
}

export default App;
