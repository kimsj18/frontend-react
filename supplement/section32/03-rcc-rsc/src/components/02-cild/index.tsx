// "use client" 를 붙이진 않았지만, 부모가 RCC이므로, 자식도 RCC

export default function Child() {

    console.log("자식컴포넌트가 렌더링 되었습니다.")    // 브라우저에서 찍히면? 브라우저에서 재실행 됬다는 뜻: 클라이언트 컴포넌트

    return (
        <>
            <div>저는 자식입니다</div>
        </>
    )
}

// 부모가 클라이언트 컴포넌트면 자식은 싹다 클라이언트 컴포넌트가 된다.