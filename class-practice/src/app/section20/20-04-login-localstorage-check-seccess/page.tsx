"use client"

import LoginSuccessPage from "@/app/section21/21-05-login-localstorage-check-hoc-seccess/page"
import { withAuth } from "@/commons/hocs/20-05-with-auth"
import { gql, useQuery } from "@apollo/client"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const FETCH_USER_LOGGED_IN = gql`
    query{
        fetchUserLoggedIn{
            email, name
        }
    }

`


export default withAuth(function LoginSuccessPage() {
    const { data } = useQuery(FETCH_USER_LOGGED_IN)

    return (

        <>
            {data?.fetchUserLoggedIn?.name} 하이
        </>

    )
})

// function loginSuccesspage() {
//     const { data } = useQuery(FETCH_USER_LOGGED_IN)

//     return (

//         <>
//             {data?.fetchUserLoggedIn?.name} 하이
//         </>

//     )
// }

// export default withAuth(LoginSuccessPage)()