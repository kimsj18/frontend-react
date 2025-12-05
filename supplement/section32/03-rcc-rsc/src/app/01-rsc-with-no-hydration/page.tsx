// "use client"    //서버 컴포넌트 (use client 없으면)

export default function RscWithNoHydrationPage() {

    console.log("요청이 완료되었습니다.")

    return (
        <>
            <button>요청하기</button>
        </>
    )

    // RSC에서 안됨
    // return <button onClick={() => {}}> 요청하기</button>
}

// 1. 모든컴포넌트를 RCC로 하면 안좋은 이유
//      - 불필요한 하이드레이션 발생 => "요청이 완료되었습니다." 브라우저에서 재실행 됨
//      - 불필요한 하이드레이션을 위한 코드조각 다운로드로 인한 용량 증가

// 2. 모든 컴포넌트를 RSC로 할수 없는 이유
//      - onClick, onChange, useState, useEffect, useQuery 등은 브라우저에서 수분공급이 이루어져야함
//          => 사실상 과거 React17에서는 모든 컴포넌트가 RCC