"use client"

import { withAuth } from "@/commons/hocs/30-02-with-auth-refreshtoken-refresh"
import { gql, useApolloClient, useQuery } from "@apollo/client"

const FETCH_USER_LOGGED_IN = gql`
    query{
        fetchUserLoggedId {
            _id, email, name
        }
    }
`

function LoginRefreshtokenMovedPage() {
    const { data } = useQuery(FETCH_USER_LOGGED_IN)

    return (
        <>
            {data?.fetchUserLoggedId?.name}님 환영합니다.

        </>

    )


}

export default withAuth(LoginRefreshtokenMovedPage)