import React,{useState , useEffect} from 'react';
import Input_box from './components/Input_box';
import './App.css';
import image from './assets/todo.jpg';
import deleteIcon from './assets/delete.png';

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
      const initialTasks = data.todos.slice(0, 10).map(item => ({
        text: item.todo,
        isChecked: item.completed
      }));
      setTasks(initialTasks);
    })
    .catch(error => console.error('Error fetching tasks:', error));
}, []);



return (

    <>
     <h1 className= "flex items-center justify-center bg-red-300 text-2xl md:text-4xl text-white border border-gray-300 rounded-b-md py-3">
      To-Do List
      </h1> 


     <Input_box AddTask={AddTask} /> 


    <div className="flex flex-col md:flex-row w-full h-full">
      <div className="flex flex-col w-full md:w-2/3 h-full p-2 md:p-4 "> 
      <h1 className="text-xl md:text-2xl font-bold m-4 ">Today: </h1>
      

      {tasks.map((task, index) => (
        <div key={index} className="flex items-center justify-between bg-gradient-to-r from-red-200 to-red-400 text-white  border border-gray-300 rounded-b-md m-2 p-2 h-14  w-full max-w-3xl text-sm md:text-lg font-extrabold "  >

      <input className ="flex-start w-5 md:w-7 h-5 md:h-7  mr-3"
      type= "checkbox"
      checked= {task.isChecked}
      onChange= {(e)=> {
        const newTasks = [...tasks];
        newTasks[index].isChecked = e.target.checked;
        setTasks(newTasks);
      }}/>
      
       <span  className="flex-1 break-words">
          {task.text} </span>



         <button className='bg-red-400 p-2  text-white  ml-3 rounded shrink-0'
          onClick={() => {
           const newTasks = tasks.filter((_, i) => i !== index);
           setTasks(newTasks);
         }}>
           <img src={deleteIcon} alt="Delete" className="w-6 h-6" />
         </button> 
          </div> 
    
      ))}
    
      <button className='flex items-center m-4 bg-red-400 text-black py-3 px-4 rounded  text-xl md:text-2xl  w-full md:w-2/3 '
       onClick={() => setTasks([])}> Clear All</button>
      

      <h1 className="text-xl font-semibold m-4">Total tasks: {tasks.length}</h1>
      <h1 className="text-xl font-semibold m-4">Completed Tasks: {tasks.filter((t) => t.isChecked).length}</h1>
      
      
       
        </div> 
        <div className=" w-full md:w-1/3 h-screen p-2  ">
          <img  className="w-full h-screen md:h-700px object-cover rounded-lg shadow-lg pr-2" 
          src={image} alt="todo" />
        </div>
        </div>
  
    </>
  );
};



export default App;