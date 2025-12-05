"use client"

import { gql, useQuery } from "@apollo/client"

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

export default function PaginationPage() {
    const { data, refetch } = useQuery(FETCH_BOARDS)

    const onClickPage = (page: number) => () => {
        // refetch({ page: page})
        refetch({ page })
    }

    return (
        <div>
            {data?.fetchBoards.map((el) => (
                <div key={el._id}>
                    <span>{el._id}</span>
                    <span>{el.title}</span>
                    <span>{el.writer}</span>
                </div>
            ))}
            {new Array(10).fill("페이지네이션").map((_, index) => ( // 쓰지않는 변수는 _ 로 명칭
                <button key={index + 1} onClick={onClickPage(index + 1)} >{index + 1} </button>
            ))}
        </div>
    )
}