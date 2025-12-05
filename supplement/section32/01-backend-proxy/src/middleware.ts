
export async function meddleware(request) {
    if (request.nextUrl.pathname === "mynaver2") {
        console.log("Next 서버에 요청")

        const result = await fetch("https://www.naver.com");
        const data = await result.text();

        return new Response(
            data, {
            status: 200,
            headers: { "Content-Type": "text/html" }
        })
    }
}

export const config = {
    matcher: ["/mynaver2"],
}