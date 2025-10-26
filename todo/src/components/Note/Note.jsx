import { useState } from "react"
import NoteCard from "./NoteCard"

const Note = () => {

    const[title, setTitle] = useState('')
    const[note, setNote] = useState('')

    const[card, setCard] = useState([])

    function handleSaveButton() {
        if(title === '' || note === '') return;

        setCard(prev => {
            return [...prev, {key : Date.now(), title : title, content : note},]
        })
        setTitle('')
        setNote('')
    }

    function handleEditButton(key) {
        if(title || note){
            alert('Please save your current changes before editing a new note.');
            return;
        }

        let tempCard = card.filter(item => {return item.key === key})

        setTitle(tempCard[0].title)
        setNote(tempCard[0].content)

        setCard(prev => {return prev.filter((card) => {return (card !== tempCard[0])})})
    }

    function handleDeleteButton(key) {
        setCard(prev => {return prev.filter((card) => {return (card.key !== key)})})
    }

    return(
        <>
            <div className="flex flex-col justify-center items-center">
                <div className="flex justify-center items-start mb-10">
                    <div className="flex flex-col justify-center items-center mr-5">
                        <input className="w-2xs p-2.5 border-gray-500 border-2 focus:outline-0" maxLength={15} onChange={(event) => {setTitle(event.target.value)}} placeholder="Title" type="text" value={title}/>
                        <textarea className="w-2xs p-2.5 border-gray-500 border-2 focus:outline-0 resize-none" maxLength={100} onChange={(event) => {setNote(event.target.value)}} placeholder="Add notes" value={note}></textarea>
                    </div>
                    <button className="bg-gray-800 text-gray-500 font-medium h-12 w-20 cursor-pointer duration-150 hover:text-gray-300" onClick={handleSaveButton}>
                        Save
                    </button>
                </div>

                <div className="flex flex-wrap gap-2.5 w-full mb-10 p-2.5">
                    {card.map((item) => {
                        return(
                            <span key={item.key}>
                                <NoteCard title={item.title} content={item.content} cardKey={item.key} edit={handleEditButton} delete={handleDeleteButton} />
                            </span>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default Note