import React, {useState} from 'react';

const Input_box = ({AddTask}) => {
  const [inputValue, setInputValue] = useState('');
  const handleAddTask = () => {
    if (inputValue.trim() !== '') {
      AddTask(inputValue);
      setInputValue('');
    }
  };

return (
    <div className="flex flex-col md:flex-row justify-center gap-3">
      <input className= "flex items-center justify-center bg-gradient-to-r from-red-200 to-red-400 text-2xl text-white  border border-gray-300 rounded-b-md m-2 p-2 w-full md:w-80" 
        type="text"
        value={inputValue}
        placeholder='Enter Task'
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button  className= "flex items-center justify-center bg-gradient-to-r from-red-200 to-red-400 text-white  border border-gray-300 rounded-b-md m-2 p-2 w-full md:w-auto font-extrabold  " 
        onClick={handleAddTask}
      >
        Add   </button>
       

    </div>
);
};


export default Input_box;
