const App = () => {

    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    
    //  이벤트 핸들러 함수
    //  handleChangeEmail 형태도 많이 쓰임
    const onChangeEmail = (event) => {
        console.log(event.target)    // 작동된 태그
        console.log(event.target.value)  // 작동된 태그에 입력된 값
        setEmail(event.target.value)
    }

    const onChangePassword = (event) => {
        console.log(event.target.value)
        setPassword(event.target.value)

    }

    const onClickSignUp = (event) => {
        console.log(email)  // 저장이 잘 됬는지 확인
        console.log(password)   // 저장이 잘 됬는지 확인

        if(email.includes("@") === true){
            // 정상이므로 백엔드 컴퓨터에 정보 전달
            alert("회원가입을 축하합니다.")
        }else{
            alert("이메일이 올바르지 않습니다.")
        }
    }

    return (
        <div className="철수의App">
            이메일: <input type="text" onChange={onChangeEmail} /> <br />
            비밀번호: <input type="password" onChange={onChangePassword}/> <br/>
            <button onClick={onClickSignUp}>회원가입</button>
        </div>
    )
}