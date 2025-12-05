import { useRouter } from "next/navigation"

export const useLoginCheck = () => {
    const router = useRouter()


    const loginCheck기능 = () => {
        // 1. 로그인 검증하기
        // ...


        // 2. 로그인 검증 실패 처리
        alert("로그인이 필요합니다.")
        router.push("로그인페이지로 이동");
    }

    return {
        // 이름: 철수랑 같다, 대신 함수를 넣은것
        loginCheck: loginCheck기능
    }
}