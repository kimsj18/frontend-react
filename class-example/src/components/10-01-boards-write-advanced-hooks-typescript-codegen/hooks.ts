
"use client"

import { useMutation } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";
import { FETCH_BOARD, 나의그래프큐엘셋팅, 나의그래프큐엘수정셋팅 } from "./queries";
import { IMyvariables } from "./types";
import { CreateBoardDocument, CreateBoardMutation, CreateBoardMutationVariables } from "@/commons/graphql/graphql";





export default function useBoardsWriteAdvanced() {
    const 내주소변수 = useParams();
    const router = useRouter();


    const [mywriterInput, setMywriterInput] = useState("")
    const [mytitleInput, setMytitleInput] = useState("")
    const [mycontentInput, setMycontentInput] = useState("")


    // API 타입 다운로드
    // 1. result 타입 적용하기
    // 2. variables 타입 적용하기
   
    const [게시글등록API요청함수] = useMutation<CreateBoardMutation, CreateBoardMutationVariables>(CreateBoardDocument)
    const [게시글수정API요청함수] = useMutation(나의그래프큐엘수정셋팅)

    const onClickSubmit = async () => {
        const result = await 게시글등록API요청함수({
            // variables => $와 같은 역할을 함
            variables: {
                mywriter: mywriterInput,
                mytitle: mytitleInput,
                mycontent: mycontentInput
            }
        });
        
        console.log(result)
        router.push(`/section09/09-03-boards-advanced/${result.data?.createBoard?.number}`)
    }

    // 컴포넌트 안에서 동적라우팅의 [변수]를 사용하는 경우에는 주의할 것
    // 임포트 당한 페이지의 주소에 [변수]가 있는 경우만 가능하기 때문
    const onClickUpdate = async () => {

     

        const myvariables: IMyvariables = {
            mynumber: Number(내주소변수.number)
        }
        if (mywriterInput !== "") myvariables.mywriter = mywriterInput;
        if (mytitleInput !== "") myvariables.mytitle = mytitleInput;
        if (mycontentInput !== "") myvariables.mycontent = mycontentInput;
        const result = await 게시글수정API요청함수({

            // variables => $와 같은 역할을 함
            // variables: {
            //     mynumber: Number(내주소변수.number),
            //     mywriter: mywriterInput,
            //     mytitle: mytitleInput,
            //     mycontent: mycontentInput
            // },
            variables: myvariables,
            refetchQueries: [
                { query: FETCH_BOARD, variables: { number: Number(내주소변수.number) } }
            ]
        });
        console.log(result)
        router.push(`/section09/09-03-boards-advanced/${result.data.updateBoard.number}`)
    }

    const onChangeWriter = (event: ChangeEvent<HTMLInputElement>) => {
        setMywriterInput(event.target.value)
    }

    const onChangeTitle = (event: ChangeEvent<HTMLInputElement>) => {
        setMytitleInput(event.target.value)
    }

    const onChangeContent = (event: ChangeEvent<HTMLInputElement>) => {
        setMycontentInput(event.target.value)
    }

    return {
        작성자변경하는기능: onChangeWriter,
        제목변경하는기능: onChangeTitle,
        onChangeContent: onChangeContent,
        onClickUpdate,  // shorthand-property => 이름이 같으면 줄여서 작성가능
        onClickSubmit

    }

}