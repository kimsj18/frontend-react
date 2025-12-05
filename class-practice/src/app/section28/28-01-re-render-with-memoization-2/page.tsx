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
        console.log("이전카운트:", countState)
        setCountState((prev) => prev + 1)
    }, []);


    // 변형1) useMemo로 useCallback 만들기 응용
    const onClickCountState2 = useMemo(
        () => () => {
            setCountState(countState + 1)
        }, [])

    return (
        <>

            <div>카운드(let): {countLet}</div>
            <button onClick={onClickCountLet}>카운드(let) +1 올리기</button>

            <div>카운드(state): {countState}</div>
            <button onClick={onClickCountState}>카운드(state) +1 올리기</button>

            {/* 변형1) useMemo로 useCallback 만들기 응용 */}
            <div>카운드(state): {countState}</div>
            <button onClick={onClickCountState2}>카운드(state) +1 올리기</button>

            {/* 변형2) 로직과 UI를 함께 쓰기 => 유지보수 힘듦 */}
            <div>카운드(state): {countState}</div>
            <button onClick={useCallback(() => {
                setCountState((prev) => prev + 1)
            }, [])}>카운드(state) +1 올리기</button>
        </>

    )



}