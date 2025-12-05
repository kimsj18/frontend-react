"use client"

import { gql, useMutation, useQuery } from "@apollo/client"
import { useRouter } from "next/navigation"

const FETCH_BOARDS = gql`
    query fetchBoards($page: Int){
        fetchBoards(page: $page) {
            _id
            writer
            title
            contents
        }
    }
`

const UPDATE_BOARD = gql`
    mutation {
        updateBoard(
            boardId: "690bfba3d4299d0029cd21dd",
            password: "1234",
            updateBoardInput: {
                title: "라떼제목변경됨",
                contents: "내용 변경됨"
            }
        ){
            _id, writer, title, contents
        }
    }
`

export default function PaginationPage() {
    const { data, refetch } = useQuery(FETCH_BOARDS)

    const [updateBoard] = useMutation(UPDATE_BOARD)

    const onClickUpdate = () => {
        updateBoard();
    }


    return (
        <div>
            {data?.fetchBoards.map((el, index) => (
                <div key={el._id}>
                    <span>{el._id}</span>
                    <span>{el.title}</span>
                    <span>{el.writer}</span>
                </div>
            ))}
            <button onClick={onClickUpdate}>데이터 수정하기</button>
        </div>
    )
}