import { Link } from 'react-router'

const Aaa = () => {


    return (
        <>
            <div>Aaa 페이지입니다.</div>

            {/* 1. 리엑트의 이동방식: JS로 만들어진 컴포넌트만 바꿔치기 */}
            <Link to="/bbb">bbb로 갈래요</Link>

            {/* 2. HTML 이동방식: html 새로접속(느림) => html, boby, head 모두 다시시작 */}
            {/* 파일이 아닌 주소로 이동하기에 . 없음 */}
            <a href='/bbb'>bbb로 갈래요</a>
        </>
    )
}

export default Aaa