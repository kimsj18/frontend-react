"use client"

import { gql, useMutation, useQuery } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";



const 나의그래프큐엘셋팅 = gql`
# 변수의 타입 적는곳
mutation createBoard($mywriter: String, $mytitle: String, $mycontent: String){
#실제 우리가 전달할 변수 적는 것
  createBoard(writer: $mywriter, title: $mytitle, contents: $mycontent){
    number
    message
  }
}
`;

const 나의그래프큐엘수정셋팅 = gql`
# 변수의 타입 적는곳
mutation updateBoard($mynumber: Int, $mywriter: String, $mytitle: String, $mycontent: String){
#실제 우리가 전달할 변수 적는 것
  updateBoard(number:$mynumber, writer: $mywriter, title: $mytitle, contents: $mycontent){
    number
    message
  }
}
`;

const FETCH_BOARD = gql`
query fetchBoard($number: Int){
  fetchBoard(number: $number){
    number,writer,title,contents
  }
}
`;

export default function BoardsWriteAdvanced(props) {
    const 내주소변수 = useParams();
    const router = useRouter();


    const [mywriterInput, setMywriterInput] = useState("")
    const [mytitleInput, setMytitleInput] = useState("")
    const [mycontentInput, setMycontentInput] = useState("")

    const [게시글등록API요청함수] = useMutation(나의그래프큐엘셋팅)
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
        router.push(`/section09/09-03-boards-advanced/${result.data.createBoard.number}`)
    }

    // 컴포넌트 안에서 동적라우팅의 [변수]를 사용하는 경우에는 주의할 것
    // 임포트 당한 페이지의 주소에 [변수]가 있는 경우만 가능하기 때문
    const onClickUpdate = async () => {

        const myvariables = {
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

    const onChangeWriter = (event) => {
        setMywriterInput(event.target.value)
    }

    const onChangeTitle = (event) => {
        setMytitleInput(event.target.value)
    }

    const onChangeContent = (event) => {
        setMycontentInput(event.target.value)
    }



    return (
        <>
            작성자: <input type="text" onChange={onChangeWriter} defaultValue={props.data.fetchBoard.writer} /><br />
            제목  : <input type="text" onChange={onChangeTitle} defaultValue={props.data.fetchBoard.title} /><br />
            내용  : <input type="text" onChange={onChangeContent} defaultValue={props.data.fetchBoard.contents} /><br />
            <button onClick={props.isEdit ? onClickUpdate : onClickSubmit}>
                게시글 {props.isEdit ? "수정" : "등록"}하기
            </button>
        </>
    )

}