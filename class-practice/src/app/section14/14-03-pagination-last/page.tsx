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
const FETCH_BOARDS_COUNT = gql`
    query fetchBoardsCount{
        fetchBoardsCount
    }
`

export default function PaginationPage() {
    const { data, refetch } = useQuery(FETCH_BOARDS)
    const { data: dataBoardsCount } = useQuery(FETCH_BOARDS_COUNT)
    const [startPage, setStartPage] = useState(1)

    const lastPage = Math.ceil((dataBoardsCount?.fetchBoardsCount ?? 10) / 10)


    const onClickPage = (event) => {
        refetch({ page: Number(event.target.id) })
    }

    const onClickPrevPage = () => {
        if (startPage === 1) return  //early-exit 맞으면 종료

        setStartPage(startPage - 10)
        refetch({ page: startPage - 10 })
    }


    const onclickNextPage = () => {
        // if(startPage + 10 > lastPage) return

        if (startPage + 10 <= lastPage) {
            setStartPage(startPage + 10)
            refetch({ page: startPage + 10 })
        }

    }

    const onClickLastPage = () => {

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

            {/* {new Array(10).fill("페이지네이션").map((_, index) => {
                if (index + startPage <= lastPage) { // 쓰지않는 변수는 _ 로 명칭
                    return (<button key={index + startPage
                    } onClick={onClickPage} id={String(index + startPage)} >{index + startPage} </button>)
                } else {
                    return <span>귤</span>
                }
            })} */}

            {new Array(10).fill("철수").map(
                (_, index) =>
                    index + startPage <= lastPage && (
                        <button
                            key={index + startPage}
                            id={String(index + startPage)}
                            onClick={onClickPage}
                        >
                            {index + startPage}
                        </button>
                    )
            )}

            <button onClick={onclickNextPage}>다음</button>
            {/* <button onClick={onClickLastPage}>마지막페이지</button> */}
        </div >
    )
}