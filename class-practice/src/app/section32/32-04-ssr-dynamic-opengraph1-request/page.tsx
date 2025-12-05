
"use client"

// 요청자관점 => 카카오톡 개발자, 디스코드 개발자 등
export default function HtmlScrapingPage() {

    const onClickScraping = async () => {
        // 1. 채팅으로 입력된 문자열에 주소가 있는지 찾기(http~~로 시작하는 것)


        // 2. 해당 주소로 스크래핑 하기
        const 상품ID = "692482a6d4299d0029cd2f69"
        const res = await fetch(`http://localhost:3000/section32/32-04-ssr-dynamic-opengraph2-provider/${상품ID}`)
        const data = await res.text()
        console.log(data)

        // 3. 메타태그에서 오픈그래프(og:~~) 찾기
        const result = data.split("<meta").filter((el) => el.includes('property="og:'))
        console.log(result);

        // 4. 오픈그래프에 담긴 title, image, description 등을 state에 담아서 화면에 렌더하기


    }

    return <button onClick={onClickScraping}>채팅 입력 후 엔터치기</button>

}