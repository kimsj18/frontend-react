"use client"

export default function HtmlScrapingPage() {

    const onClickScraping = async () => {

        //네이버는 CORS문제 발생
        const res = await fetch("https://vibe-coding-supabase-kwtm.vercel.app/magazines")
        const data = await res.text()
        console.log(data)
    }
    return <button onClick={onClickScraping}>긁어오기</button>

}