"use client"    // 클라이언트 컴포넌트
import Child from "@/components/02-cild"


export default function ParentPage() {

    console.log("부모컴포넌트가 렌더링 되었습니다.")

    return (
        <>
            <div>저는 부모입니다</div>
            <Child />
        </>
    )
}


// 부모가 RCC면 자식도 RCC가 되으며, 
// 최상위 페이지가 RCC이면, 하위 컴포넌트는 모두 RCC가 됨.
// 따라서, 최상위 페이지는 가급적 RSC로 적용

// 페이지 단계에서는 가급적 서버컴포넌트 사용
