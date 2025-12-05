
// import React from "react"
import { useState } from "react" 

const Board = () => {
    // const [writer, setWriter] = React.useState
    const [writer, setWriter] = useState("")
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")

    const [isActive, setIsActive] = useState(false);


    const onChangeWriter = (event) => {
        setWriter(event.target.value)

        if (event.target.value !== "" && title !== "" && content !== "") {
            setIsActive(true)
        }else{ 9
            setIsActive(false)
        }
    }

    const onChangeTitle = (event) => {
        setTitle(event.target.value)

        if (writer !== "" && event.target.value !== "" && content !== "") {
            setIsActive(true)
        }else{
            setIsActive(false)
        }
    }

    const onChangeContent = (event) => {
        setContent(event.target.value)

        if (writer !== "" && title !== "" && event.target.value !== "") {
            setIsActive(true)
        }else{
            setIsActive(false)
        }
    }

    //<button style={{}} /> 중괄호가 두개인 이유: 객체를 넣는 것이므로
    // const 버튼스타일 = {backgroundcolor: "red"} 


    return (
        <>
            작성자: <input type="text" onChange={onChangeWriter} /><br />
            제목: <input type="text" onChange={onChangeTitle} /><br />
            내용: <input type="text" onChange={onChangeContent} /><br />
            <button style={{ backgroundColor: isActive ? "yellow" : "gray" }}>등록하기</button>
        </>
    )
}

export default Board