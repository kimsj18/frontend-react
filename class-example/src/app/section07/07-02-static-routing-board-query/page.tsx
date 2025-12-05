
"use client"

import { useRouter } from "next/navigation"

export default function StaticRoutionBoardPage() {
    const router = useRouter()

    const onClickSubmit1 = () => {


        alert("게시글 등록 성공")
        router.push("/section07/07-02-static-routing-board-query-moved/350")
    }

    const onClickSubmit2 = () => {

        alert("게시글 등록 성공")
        router.push("/section07/07-02-static-routing-board-query-moved/2")
    }
    const onClickSubmit3 = () => {

        alert("게시글 등록 성공")
        router.push("/section07/07-02-static-routing-board-query-moved/3")
    }

    return (
        <>
            <button onClick={onClickSubmit1}>350번 게시글 등록</button><br />
            <button onClick={onClickSubmit2}>2번 게시글 등록</button><br />
            <button onClick={onClickSubmit3}>3번 게시글 등록</button><br />
        </>
    )
}