import React, { useState } from 'react'

export default function RandomQuote() {
    const quotes = [
        "Học, học nữa, học mãi.",
        "Thất bại là mẹ thành công.",
        "Không gì là không thể.",
        "Kiến tha lâu đầy tổ.",
        "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
        "Khôn đi cùn nhau nhữn ngày mưa, thì đừn gặp nhau nhữn ngày nán"
    ];

    const [value, setValue] = useState("");

    const handleClick=()=>{
        setValue(quotes[Math.floor(Math.random()*quotes.length)]);
    }

    return (
        <div>
            <h2>Câu nói truyền cảm hứng hôm nay</h2>
            <p>{value}</p>
            <button onClick={handleClick}>Lấy câu nói mới</button>
        </div>
    )
}
