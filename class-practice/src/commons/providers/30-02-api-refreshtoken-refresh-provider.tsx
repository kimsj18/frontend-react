"use client";

import {
    ApolloClient,
    ApolloLink,
    ApolloProvider,
    fromPromise,
    gql,
    InMemoryCache,
} from "@apollo/client";
import { createUploadLink } from "apollo-upload-client";
import { useAccessTokenStore } from "../stores/20-01-access-token-store";
import { onError } from "@apollo/client/link/error";
import { getAccessToken } from "../libraries/30-01-get-access-token";
import { useEffect, useState } from "react";
import { useLoadedStore } from "../stores/30-02-loaded-store";


export default function ApiRefreshtokenrefreshProvider(props) {
    const { accessToken, setAccessToken } = useAccessTokenStore();
    const { setIsLoaded } = useLoadedStore()

    useEffect(() => {
        getAccessToken().then((newAccessToken) => {
            if (newAccessToken) setAccessToken(newAccessToken);

        }).finally(setIsLoaded)
    }, []);

    const errorLink = onError(({ graphQLErrors, operation, forward }) => {
        // 1. 에러 캐치
        if (typeof graphQLErrors !== "undefined") {
            for (const err of graphQLErrors) {
                if (err.extensions?.code === "UNAUTHENTICATED") {
                    // 2. refreshToken으로 accessToken 재발급 받기
                    return fromPromise(
                        getAccessToken().then((newAccessToken) => {

                            // 3. 재발급 받은 accessToken 저장하고, 방금 실패한 쿼리 재요청
                            setAccessToken(newAccessToken)
                            operation.setContext({
                                headers: {
                                    ...operation.getContext().headers,
                                    Authorizaton: `Bearer ${newAccessToken}`
                                }
                            })
                        })
                    ).flatMap(() => forward(operation))
                }
            }
        }



    })

    const uploadLink = createUploadLink({
        uri: "https://main-practice.codebootcamp.co.kr/graphql",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include"
    });

    const client = new ApolloClient({
        link: ApolloLink.from([errorLink, uploadLink]),
        cache: new InMemoryCache(),
    });

    return <ApolloProvider client={client}>{props.children}</ApolloProvider>;
}