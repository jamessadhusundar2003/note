
import { useState } from "react"

const Todo = () => {

    const [input, setInput] = useState('')

    const [list, setList] = useState([])

    function handleAddButton() {
        if(input === "") return;
        setList((prevList) => {return([...prevList, {key : Date.now(), todo : input}])});
        setInput('')
    }

    function handleDeleteButton(key) {
            setList((prevList) => prevList.filter((item) => item.key !== key));
        }

    return(
        <>
            <div>
                <div className="flex justify-center mb-10">
                    <input className="w-2xs p-2.5 border-gray-500 border-2 focus:outline-0" maxLength={30} onChange={(event) => {setInput(event.target.value)}} placeholder="Add something before you forget" type="text" value={input}/>
                    <button className="bg-gray-800 text-gray-500 font-medium h-12 w-20 cursor-pointer duration-150 hover:text-gray-300" onClick={handleAddButton}>
                        Add
                    </button>
                </div>

                <div>
                    <ul className="flex flex-col justify-center items-center">
                        {list.map((item) => {
                            return (
                                <span className="bg-gray-900 flex justify-between items-center mb-2.5 duration-150 hover:bg-gray-700" key={item.key}>
                                    <span className="flex justify-start items-center h-5 w-96 mr-5">
                                        <input className="h-4 w-4 mr-5 ml-5" type="checkbox" />
                                        <li className="text-gray-300 font-sans font-medium">
                                            {item.todo}
                                        </li>
                                    </span>
                                    <button className="bg-gray-800 text-gray-500 font-medium h-12 w-20 cursor-pointer duration-150 hover:text-red-700" onClick={() => handleDeleteButton(item.key)}>
                                        Delete
                                    </button>
                                </span>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Todo