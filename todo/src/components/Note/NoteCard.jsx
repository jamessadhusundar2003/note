
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";

const NoteCard = (props) => {
    return(
        <>
            <div className="bg-gray-900 flex flex-col justify-start items-start h-auto w-72 p-2.5 rounded-lg duration-150 hover:bg-gray-800">
                <span className="flex justify-between items-center w-full">
                    <h2 className="text-gray-400 text-xl mb-4 duration-150 hover:text-gray-200">
                        {props.title}
                    </h2>

                    <span>
                        <button className="text-2xl mr-2.5 cursor-pointer duration-150 hover:text-blue-500" onClick={() => {props.edit(props.cardKey)}}>
                            <MdModeEdit />
                        </button>
                        <button className="text-2xl cursor-pointer duration-150 hover:text-red-700" onClick={() => {props.delete(props.cardKey)}}>
                            <MdDelete />
                        </button>
                    </span>
                </span>
                <p className="text-gray-400 break-all">{props.content}</p>
            </div>
        </>
    )
}

export default NoteCard