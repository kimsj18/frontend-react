"use client"

import Rsc from "./rsc"

export default function Rcc({ children }) {
    console.log("클라이언트 컴포넌트가 렌더링 되었습니다.")

    return (
        <>
            <div>저는 클라이언트 컴포넌트 입니다.</div>
            {/* <Rsc/> */}
            <>{children}</>
        </>
    )


}