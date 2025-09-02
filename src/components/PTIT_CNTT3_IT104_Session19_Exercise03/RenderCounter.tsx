import React, { useState, useRef} from 'react'

export default function RenderCounter() {
    const [value, setValue]= useState("");

    const renderCount = useRef(0);
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        console.log(111,e.target.value);
        renderCount.current = renderCount.current+1;
        setValue(e.target.value);
     
    }


    return (
        <div>
            <label htmlFor="">Input: </label>
            <input type="text" onChange={handleChange}/>
            <p>Components đã render: <b>{renderCount.current}</b> lần</p>
        </div>
    )
}

