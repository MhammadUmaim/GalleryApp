
const Card = (props) => {
    let data = props.elem
    console.log('data: ', data)
    return (
        <a href={data.url} target='blank'>
            <div className=' h-55 w-75 overflow-hidden'>
                <img className='h-full w-full object-cover rounded-2xl' src={data.download_url} alt="" />
            </div>
            <div>
                <h2 className='font-semibold text-lg '>{data.author}</h2>
            </div>
        </a>
    )
}

export default Card