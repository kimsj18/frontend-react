"use client"

export default function MapElPage() {
    // 1. 기본방법
    ["철수", "영희", "훈이"].map((el, index) => {
        console.log(el)
        console.log(index)
    });

    console.log("=================================");

    // 2. 매개변수 변경 방법
    ["철수", "영희", "훈이"].map((asdfadf, qwerqwer) => {
        console.log("asdfasdf: ", asdfadf);
        console.log("qwerqwer: ", qwerqwer)
    })

    console.log("=================================");

    // 3. 함수선언식
    ["철수", "영희", "훈이"].map(function (asdfadf, qwerqwer) {
        console.log("asdfasdf: ", asdfadf);
        console.log("qwerqwer: ", qwerqwer)
    })

    console.log("=================================");

    // 4. el과 index 바꾸기
    ["철수", "영희", "훈이"].map((index, el) => {
        console.log("index: ", index);
        console.log("el: ", el)
    })

    return <></>
}