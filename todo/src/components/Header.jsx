
const Header = (props) => {

    return(
        <>
            <div className="bg-gray-900 flex justify-start items-center h-14 w-full mb-14">
                <h1 className="text-gray-500 text-2xl ml-10 cursor-pointer duration-150 hover:text-gray-400" onClick={props.flag}>{props.title}</h1>
            </div>
        </>
    )
}

export default Header