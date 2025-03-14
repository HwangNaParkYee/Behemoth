import axios from "axios";
import React, {useState} from "react";

const SignUp = () => {
  const [state, setState] = useState({
    userId :'',
    password: '',
    confirmPassword: '',
    nickname: ''
  });

  const handleOnChange =(e)=>{
    setState({
      ...state,
      [e.target.name] : e.target.value,
    })
  }

  const handleSeubmit = async () => {
    if(state.password !== state.confirmPassword){
        alert('비밀번호가 일치하지 않습니다.')
        return;
    }
    try{
        const response = await axios.post("https://crud.sku-sku.com/signup",{
        userId: state.userId,
        password: state.password,
        nickname: state.nickname
    });

    alert("회원가입 성공!"+response.data.nickname+"님");
    console.log(response.data)

  }catch(error){
    if(error.response){
        alert("회원가입 실패")
        console.log("회원가입 실패", error.message)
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
        <p>비밀번호 확인</p>
        <input type="password" value={state.confirmPassword} onChange={handleOnChange} name="confirmPassword" className="bg-gray-200"/>
      </div>
      <div>
        <p>닉네임</p>
        <input type="text" value={state.nickname} onChange={handleOnChange} name="nickname" className="bg-gray-200" />
      </div>
      <div>
        <button onClick={handleSeubmit} className="bg-gray-500 text-white mt-5 p-2">SIGN UP</button>
      </div>
    </div>
  );
};

export default SignUp;