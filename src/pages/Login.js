import React, { useState } from 'react';
import "./Login.css";
import axios from 'axios';

export default function Login() {
    const [tell, setTell] = useState("");
    const [valid, setValid] = useState(false);

    const handleChange = (e) => {
        const value = e.target.value;
        setTell(value);
        setValid(value.length === 11);
    };

    const handleLogin = () => {
        if (!valid) return;
        const newUser = { phone: tell };
        axios.post("http://localhost:3000/users", newUser)
            .then(res => {
                console.log("کاربر ثبت شد:", res.data);
                alert("ورود با موفقیت انجام شد!");
            })
            .catch(err => {
                console.error(err);
                alert("خطا در ثبت کاربر!");
            });
    };

    return (
        <div className='login-page'>
            <form onSubmit={e => e.preventDefault()}>
                <div className="logo-form text-center">
                    <img src="https://assets.khanoumi.com/4.114.0.0/_toad/images/brand/logo.svg?v=1.1" alt="" />
                </div>
                <div>
                    <h3>ورود به سایت</h3>
                    <p>لطفا شماره موبایل خود را وارد کنید</p>
                    <input 
                        type="tell" 
                        placeholder='09218062257' 
                        onChange={handleChange} 
                        value={tell} 
                    />
                    <button type="button" 
                            className={valid ? "ok" : "not"} 
                            onClick={handleLogin}
                    >
                        ورود
                    </button>
                    <span>ورود به منزله پذیرش قوانین حریم خصوصی است.</span>
                </div>
            </form>
        </div>
    )
}
