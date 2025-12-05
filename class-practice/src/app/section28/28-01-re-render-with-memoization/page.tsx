"use client"

import { useCallback, useMemo, useState } from "react";

export default function ReRenderPage() {
    console.log("컴포넌트가 렌더링 되었습니다.")

    let countLet = 0
    const [countState, setCountState] = useState(0);

    // let aaa = Math.random()
    let aaa = useMemo(() => Math.random(), [])

    console.log(aaa);

    // useCallback(() => , [])
    const onClickCountLet = useCallback(() => {
        console.log("countLet : " + (countLet + 1))
        console.log(countLet + 1)

        countLet += 1

    }, []);

    const onClickCountState = useCallback(() => {
        // console.log(countState)
        setCountState((prev) => prev + 1)
    }, []);

    return (
        <>

            <div>카운드(let): {countLet}</div>
            <div>카운드(state): {countState}</div>


            <button onClick={onClickCountLet}>카운드(let) +1 올리기</button>
            <button onClick={onClickCountState}>카운드(state) +1 올리기</button>
        </>

    )



}