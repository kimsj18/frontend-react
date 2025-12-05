"use client"

import { useState } from "react"

export default function ReactHookFormBeforePage() {

    const [writer, setWriter] = useState("");
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const onChangeWriter = (e) => {
        setWriter(e.target.value)
    }

    const onChangeTitle = (e) => {
        setTitle(e.target.value)
    }

    const onChangeContent = (e) => {
        setContent(e.target.value)
    }

    const onClickSubmit = () => {
        console.log(writer + " " + title + " " + content)
    }

    console.log("리렌더링")

    return (
        <>
            작성자: <input type="text" onChange={onChangeWriter} /><br />
            제목: <input type="text" onChange={onChangeTitle} /><br />
            내용: <input type="text" onChange={onChangeContent} /><br />
            <button onClick={onClickSubmit}>게시글 등록하기</button>
        </>

    )
}