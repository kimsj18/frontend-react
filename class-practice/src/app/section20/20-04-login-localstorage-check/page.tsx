"use client"

const LOGIN_USER = gql`
    mutation loginUser($email:String!, $password:String!){
        loginUser(email:$email, password:$password){
            accessToken
        }
    }

`

import { useAccessTokenStore } from "@/commons/stores/20-01-access-token-store";
import { gql, useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { useState } from "react"

export default function LoginPage() {
    const router = useRouter()

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")

    const [loginUser] = useMutation(LOGIN_USER)

    const onChangeEmail = (e) => {
        setEmail(e.target.value)
    }

    const onChangePassword = (e) => {
        setPassword(e.target.value)
    }

    const { setAccessToken } = useAccessTokenStore()

    const onClickLogin = async () => {
        try {
            // 1. 로그인 뮤테이션 날려서 accessToken 받아오기
            const result = await loginUser({
                variables: {
                    email,
                    password
                }
            })
            const accessToken = result.data?.loginUser.accessToken
            console.log(accessToken);

            setAccessToken(accessToken)
            localStorage.setItem("accessToken", accessToken) // 임시사용 (나중에 refreshTokien으로 대체 예정)


            // 2. 로그인 성공페이지로 이동하기
            router.push("/section21/21-05-login-localstorage-check-hoc-seccess")

            // 3. 로그인 실패시 에러
        } catch (error) {
            alert(error.message)
        }

    }

    return (
        <>
            이메일: <input type="text" onChange={onChangeEmail} />
            비밀번호: <input type="text" onChange={onChangePassword} />
            <button onClick={onClickLogin}>로그인</button>
        </>
    )
}