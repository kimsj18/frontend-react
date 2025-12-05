"use client"

// 1. props 기초
// export default function Box({ apple }) {

//     return(
//     <>
//         <div>여기부터 컴넌트영역===============</div>
//         <div> {apple}</div>
//         <div>여기까지 컴넌트영역===============</div>

//     </>
//     )

// }

// 2. childrun 방식
export default function Box({ children }) {

    return(
    <>
        <div>여기부터 컴넌트영역===============</div>
        <div> {children}</div>
        <div>여기까지 컴넌트영역===============</div>

    </>
    )

}