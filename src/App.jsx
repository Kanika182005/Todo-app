import React,{useState , useEffect} from 'react';
import Input_box from './components/Input_box';
import './App.css';

function App() {
const [tasks, setTasks] = useState([]);
const [isChecked, setIsChecked] = useState(false);
const AddTask = (task) => {
  setTasks([...tasks, {text: task, isChecked:false}]);
  
};


useEffect(() => {
  fetch('https://dummyjson.com/todos')
    .then(response => response.json())
    .then(data => {
      const initialTasks = data.todos.slice(0, 7).map(item => ({
        text: item.todo,
        isChecked: item.completed
      }));
      setTasks(initialTasks);
    })
    .catch(error => console.error('Error fetching tasks:', error));
}, []);



return (

    <>
     <h1 className= "flex items-center justify-center bg-red-300 text-4xl text-white border border-gray-300 rounded-b-md ">
      To-Do List
      </h1> 


     <Input_box AddTask={AddTask} /> 


      <h1 className="text-2xl font-bold m-4 ">Today: </h1>


      {tasks.map((task, index) => (
        <div key={index} className="flex items-center justify-center bg-gradient-to-r from-red-200 to-red-400 text-white  border border-gray-300 rounded-b-md m-2 p-2 h-14 w-200 text-2xl font-extrabold " 
      
        >
      <input className ="flex-start w-8 h-8 m-2"
      type= "checkbox"
      checked= {task.isChecked}
      onChange= {(e)=> {
        const newTasks = [...tasks];
        newTasks[index].isChecked = e.target.checked;
        setTasks(newTasks);
      }}/>
          {task.text}  
        </div>
    
      ))}
      <button className='flex items-center m-4 bg-red-500 text-white py-2 px-4 rounded' onClick={() => setTasks([])}> clear all</button>
      

      <h1 className="text-xl font-semibold m-4">Total tasks: {tasks.length}</h1>
      <h1 className="text-xl font-semibold m-4">Completed Tasks: {tasks.filter((t) => t.isChecked).length}</h1>

    </>
  );
};



export default App;