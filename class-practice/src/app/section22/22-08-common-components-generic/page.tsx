"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { FormProvider, useForm } from "react-hook-form"
import { ISchema, schema } from "./schema"
import MyButton from "@/commons/components/22-08-button-generic"
import MyInput from "@/commons/components/22-08-input-generic"



export default function ReactHookFormAfterPage() {

    const { register, handleSubmit, formState } = useForm({
        resolver: zodResolver(schema),
        mode: "onChange"
    })

    const onClickSubmit = (data: ISchema) => {
        data.contents
        console.log(data)
    }

    console.log("리렌더링?")

    return (
        <>
            {/* <FormProvider   // 이걸해줘야 넘길수있다.
                // register={register}
                // handleSubmit={handleSubmit}
                // formState={formState}
            > */}
            <form onSubmit={handleSubmit(onClickSubmit)}>
                {/* 작성자: <input type="text" {...register("writer")} /><br /> */}
                {/* 제목(함수): {MyInput<ISchema>({ register: register, name: "title", type: "text" })}<br /> */}
                제목(컴포넌트): <MyInput<ISchema> register={register} name="title" type="text" /><br />
                <div style={{ color: "red" }}>{formState.errors.title?.message}</div>
                {/* 내용(함수): {MyInput<ISchema>({ register: register, name: "contents", type: "text" })}<br /> */}
                내용(컴포넌트): <MyInput<ISchema> register={register} name="contents" type="text" /><br />
                <div style={{ color: "red" }}>{formState.errors.contents?.message}</div>
                <MyButton formState={formState}>게시글 등록하기</MyButton>
            </form>
            {/* </FormProvider> */}
        </>
    )
}