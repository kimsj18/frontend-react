"use client"

import { useEffect } from "react";

export default function HydrationBasicPage() {

    // alert("하이")
    // localStorage.getItem("aaa")
    // console.log("안녕하세요")

    // 프리렌더링 예시1: process.broweer 방법
    // if (process.browser) {
    //     console.log("이건 브라우저")
    //     alert("하이")
    //     localStorage.getItem("aaa")
    //     console.log("안녕하세요")
    // } else {
    //     console.log("프론트엔드 서버")
    // }

    // 프리렌더링 예시2: typefo window 방법
    // if (typeof window !== "undefined") {
    //     console.log("이건 브라우저")
    //     alert("하이");
    //     localStorage.setItem("aaa", "123")
    //     localStorage.getItem("aaa")
    //     console.log("안녕하세요")
    // } else {
    //     console.log("프론트엔드 서버")
    // }

    // 프리렌더링무시: useEffect 방법
    useEffect(() => {
        console.log("이건 브라우저")
        alert("하이");
        // localStorage.setItem("aaa", "123")
        localStorage.getItem("aaa")
        console.log("안녕하세요")
    }, [])


    return <>아라라라</>
}