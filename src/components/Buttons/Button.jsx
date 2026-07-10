import './Button.css'


function Buttons({onMove,position}){

    return(
    <button 
    onMouseEnter={onMove}
    onClick={()=>{
        alert('Congratulations 🎉 ,you caught me 🫣 I surrender.')
    }}
     style={{
             top:position.top,
             left:position.left ,
            right:position.right,
            bottom:position.bottom
            }}
        >catch me</button>
    )
}
export default Buttons