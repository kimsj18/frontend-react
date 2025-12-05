"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ISchema, schema } from "./schema"



export default function ReactHookFormAfterPage() {

    const { register, handleSubmit, formState } = useForm({
        resolver: zodResolver(schema),
        mode: "onChange"
    })

    const onClickSubmit = (data: ISchema) => {
        console.log(data)
        console.log(data.content)
    }

    console.log("리렌더링?")

    return (
        <>
            <form onSubmit={handleSubmit(onClickSubmit)}>
                {/* 작성자: <input type="text" {...register("writer")} /><br /> */}
                제목: <input type="text" {...register("title")} /><br />
                <div style={{ color: "red" }}>{formState.errors.title?.message}</div>
                내용: <input type="text" {...register("content")} /><br />
                <div style={{ color: "red" }}>{formState.errors.content?.message}</div>
                <button disabled={!formState.isValid} style={{ backgroundColor: !formState.isValid ? "gray" : "blue", color: "white" }}  >게시글 등록하기</button>
            </form>
        </>
    )
}