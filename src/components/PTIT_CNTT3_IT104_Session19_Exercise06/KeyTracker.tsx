import React, { useEffect, useState } from 'react'

export default function KeyTracker() {
    const [keyValue, setKeyValue] = useState("");

    useEffect(()=>{
        const handle = (e:KeyboardEvent) => {
            setKeyValue(e.key);
        };
        window.addEventListener("keydown", handle);

        return()=>{
            window.removeEventListener("keydown", handle);
        };
    },[])
    return (
        <div>
            <h3>Phím bạn vừa nhập</h3>
            <p><b>[ {keyValue.toLocaleUpperCase()} ]</b></p>
        </div>
    )
}
