"use client"

export default function RestGetPage() {

    const onclickAsync = () => {
        const result = fetch("http://main-example.codebootcamp.co.kr/profile/철수")
        console.log(result) // promise
    }

    const onclickSync = async () => {
        const result = await fetch("http://main-example.codebootcamp.co.kr/profile/철수")
        const data = await result.json()
        console.log(data)   // 프로필 전체 결과 {...}
        console.log(data.name)  // 철수
    }

    return (
        <>
            <button onClick={onclickAsync} >REST-API(비동기) 요청하기</button><br />
            <button onClick={onclickSync}>REST-API(동기) 요청하기</button>
        </>
    )
}