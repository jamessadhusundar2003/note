
import { useState } from "react";

import Header from "./components/Header"
import Todo from "./components/Todo"
import Note from "./components/Note/Note"

function App() {

  const [isClicked, setIsClicked] = useState(false)

  function handleClick() {
    if(isClicked) {
      setIsClicked(prev => !prev)
    } else {
      setIsClicked(prev => !prev)
    }
  }

  const title = isClicked ? 'Todo' : 'Note';

  return (
    <>
      <div className="flex flex-col justify-start items-center h-dvh">
        <Header flag = {handleClick} title = {title}/>
        {isClicked ? <Note /> : <Todo />}
      </div>
    </>
  )
}

export default App
