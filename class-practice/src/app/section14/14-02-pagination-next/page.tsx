"use client"

import { gql, useQuery } from "@apollo/client"
import { useState } from "react"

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
    const [startPage, setStartPage] = useState(1)

    const onClickPage = (event) => {
        refetch({ page: Number(event.target.id) })
    }

    const onClickPrevPage = () => {
        setStartPage(startPage - 10)
        refetch({ page: startPage - 10 })
    }

    const onclickNextPage = () => {
        setStartPage(startPage + 10)
        refetch({ page: startPage + 10 })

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
            <button onClick={onClickPrevPage}>이전</button>
            {new Array(10).fill("페이지네이션").map((_, index) => ( // 쓰지않는 변수는 _ 로 명칭
                <button key={index + startPage} onClick={onClickPage} id={String(index + startPage)} >{index + startPage} </button>
            ))}
            <button onClick={onclickNextPage}>다음</button>
        </div>
    )
}