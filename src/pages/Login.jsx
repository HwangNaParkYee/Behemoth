import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [state, setState] = useState({
    userId :'',
    password: ''
  });
    
  const handleOnChange =(e)=>{
    setState({
      ...state,
      [e.target.name] : e.target.value,
    })
  }

  const handleSeubmit = async () => {
    try{
        const response = await axios.post("http://crud.sku-sku.com/login",{
        userId: state.userId,
        password: state.password,
    });

    const{token} = response.data

    if(token){
        localStorage.setItem("Token", token);
        alert("로그인 성공");
    }else{
        alert("토큰이 없어용")
    }
  }catch(error){
    if(error.response){
        alert("로그인 실패")
        console.log("로그인 실패", error.message)
    }
  }
}

  return (
    <div className="text-center">
      <div>
        <p>아이디</p>
        <input type="text" value={state.userId} onChange={handleOnChange} name="userId" className="bg-gray-200"/>
      </div>
      <div>
        <p>비밀번호</p>
        <input type="password" value={state.password} onChange={handleOnChange} name="password" className="bg-gray-200"/>
      </div>
      <div>
        <button onClick={handleSeubmit} className="bg-gray-500 text-white my-5 p-2">로그인</button>
      </div>
      <Link to="/signup">회원가입 하러 가기</Link>
    </div>
  );
};

export default Login;
