
"use client"

import { useRouter } from "next/navigation"

export default function StaticRoutionBoardPage() {
    const router = useRouter()

    const onClickSubmit1 = () => {


        alert("게시글 등록 성공")
        router.push("/section07/07-03-dynamic-routing-board-query-moved/350")
    }

    const onClickSubmit2 = () => {

        alert("게시글 등록 성공")
        router.push("/section07/07-03-dynamic-routing-board-query-moved/351")
    }
    const onClickSubmit3 = () => {

        alert("게시글 등록 성공")
        router.push("/section07/07-03-dynamic-routing-board-query-moved/352")
    }

    return (
        <>
            <button onClick={onClickSubmit1}>350번 게시글 등록</button><br />
            <button onClick={onClickSubmit2}>351번 게시글 등록</button><br />
            <button onClick={onClickSubmit3}>352번 게시글 등록</button><br />
        </>
    )
}