import './Child.css'
function Child(props){
    console.log(props)
    return(
        <div className='parent'>
           Good afternoon {props.name} {props.age}
        </div>
    )
}
export default Child