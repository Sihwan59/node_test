import { useState } from 'react'
import './App.css'

// 할일
// [{
//   id: String,
//   text: String,
//   complete : Bolean,
// }]


function App() {
  const [inputValue, setInputValue] = useState('')
  const [todos, setTodos] = useState([]);

  console.log(inputValue);
  return (
    <>
      <div className='app'>
        <div className='todo-container'>
          <header className='header'>
            <h1>🔥Todo List</h1>
            <p className='subtitle'> 일정을 체계적으로 관리하세요</p>
          </header>
          <form className='input-form' onSubmit={() =>console.log()}> 
            <input
              type = 'text'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='새로운 할 일을 입력하세요..'
              className='todo-input'
            />
            <button type='submit' className='add-button'>
              추가
            </button>          
          </form>
          <div className='todo-list'>
            {
              todos.length === 0? (
                <div>
              ) : ()
            }

          </div>
        </div>
      </div>
    </>
  )
}

export default App
