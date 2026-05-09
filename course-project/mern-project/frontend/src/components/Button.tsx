import { MouseEventHandler } from "react";

export function Button( {text, onClick } : { text:string, onClick: MouseEventHandler}) {
    
    return (
        <button onClick={ onClick } 
        className='btn btn-purple'>
            {text}
        </button>
    )
}
