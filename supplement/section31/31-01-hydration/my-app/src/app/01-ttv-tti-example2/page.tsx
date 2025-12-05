"use client"

export default function TtvTtiExample2Page() {

    const onClickButton = () => {
        alert("TTI 완료")
    }

    return (

        <>
            <button onClick={onClickButton}>버튼 클릭(TTV 완료)</button>
        </>
    )
}