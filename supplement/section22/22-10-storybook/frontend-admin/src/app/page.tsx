"use client"
import { MyButton, MyInput } from "@commons/ui";
import { useForm } from "react-hook-form"

interface ISchema {
  apple: string
}

export default function Home() {

  const { register, formState } = useForm<ISchema>();

  return (
    <div>
      <div>여기는 관리자프로젝트 입니다.</div>
      <div>공통컴포넌트를 모노레프에서 공유합니다.</div>
      <MyInput<ISchema> type="text" register={register} name="apple" />
      <MyButton formState={formState}>게시글 등록하기</MyButton>
    </div>
  )
}
