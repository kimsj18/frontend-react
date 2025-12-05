
export function Get() {
    console.log("Next 서버에 요청")

    return new Response(
        JSON.stringify({
            message: "요청 성공",
            mydata: "banana"
        }), {
        status: 200,
    }
    )
}