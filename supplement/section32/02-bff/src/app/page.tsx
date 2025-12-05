
"use client"



export default function SupabasePage() {


  const onClickSubmit = async () => {
    const res = await fetch("/myapi/boards", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        writer: "철수",
        title: "안녕하세요",
        content: "반갑습니다."
      })
    })
    const data = await res.json()
    console.log(data)
  }

  const onClickFetch = async () => {
    const res = await fetch("/myapi/boards")
    const data = await res.json()
    console.log(data)
  }

  return (
    <>
      <button onClick={onClickSubmit}>등록하기</button>
      <br />
      <button onClick={onClickFetch}>조회하기</button>
    </>
  )
}
