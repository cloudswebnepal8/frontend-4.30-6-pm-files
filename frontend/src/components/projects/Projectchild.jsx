
function Projectchild(props) {
    return (
        <div className="text-center border border-gray-300 sm:px-4 px-2 py-4 flex flex-col gap-3 hover:scale-102 transition duration-500">
            <img src={props.image} alt={props.title} className="h-65 sm:h-80 w-full" />
            <h1 className="text-gray-600 uppercase font-semibold">{props.title}</h1>
            <p className="text-gray-500 leading-8">{props.description}</p>
            <a href={props.url} target="_blank">
                <button className="bg-green-500 px-4 py-2 text-white font-bold">{props.button}</button>

            </a>
        </div>
    )
}

export default Projectchild