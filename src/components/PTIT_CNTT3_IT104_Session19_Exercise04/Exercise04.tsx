import React, { useState } from 'react'

export default function Exercise04() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [nameError, setNameError] = useState(false);
    const [emailError, setEmailError] = useState(false);

    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        let check = true;

        if(name===""){
            setNameError(true);
            check = false;
        }else{
            setNameError(false);
        }

        if(email.endsWith("@domain.com")){
            setEmailError(false);
        }else{
            setEmailError(true);
            check = false;
        }

        if(check){
            alert("Gửi thành công")
        }
    }

    const handleChangeName=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setName(e.target.value);
        setNameError(false);
        
    }

    const handleChangeEmail=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setEmail(e.target.value);
        setEmailError(false);
    }

    return (
        <div>
            <h2>Đăng ký thông tin</h2>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">Họ và tên</label><br />
                <input type="text" placeholder='Nhập họ và tên' onChange={handleChangeName}/><br />
                <p style={{color:"red", display: nameError ? "block" : "none"}}>Trường này là bắt buộc</p>

                <label htmlFor="">Email</label><br />
                <input type="text" placeholder='example@gmail.com' onChange={handleChangeEmail}/><br />
                <p style={{color:"red", display: emailError ? "block" : "none"}}>Email không hợp lệ</p>

                <button>Gửi</button>
            </form>
        </div>
    )
}
