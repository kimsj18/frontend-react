"use client"

import { useState } from "react";

export default function InputsRefactoringBoforePage() {
    const [inputs, setInputs] = useState({
        writer: "",
        title: "",
        content: ""
    })


    const onChangeInputs = (event) => {
        setInputs((prev) => ({
            ...inputs,
            [event.target.id]: event.target.value
        }))

        // setInputs({
        //     ...inputs,
        //     [event.target.id]: event.target.value
        // })
    4 }


    return (
        <>
            <input type="text" onChange={onChangeInputs} id="writer" />
            <input type="text" onChange={onChangeInputs} id="title" />
            <input type="text" onChange={onChangeInputs} id="content" />
        </>

    )

}