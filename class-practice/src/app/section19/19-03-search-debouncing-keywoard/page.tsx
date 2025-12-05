"use client"

import { gql, useQuery } from "@apollo/client"
import { useState } from "react"
import _ from "lodash"

const FETCH_BOARDS = gql`
    query fetchBoards($page: Int, $search: String){
        fetchBoards(page: $page, search: $search) {
            _id
            writer
            title
            contents
        }
    }
`

export default function PaginationPage() {
    const [keyword, setKeyword] = useState("");
    const { data, refetch } = useQuery(FETCH_BOARDS)

    const onClickPage = (event) => {
        // 검색에서 refetch할 때, keyword가 refetch에 이미 저장되어 있는 상태이므로, 추가로 서치:키워드 포함하지 않아도 됨
        refetch({ page: Number(event.target.id) })
    }

    const getDebounce = _.debounce((value) => {
        refetch({
            search: value,
            page: 1
        })
        setKeyword(value)

    }, 500)

    const onChageKeyword = (e) => {
        getDebounce(e.target.value)
    }


    return (
        <div>
            검색어입력: <input type="text" onChange={onChageKeyword} /><br />
            {data?.fetchBoards.map((el) => (
                <div key={el._id}>
                    <span>{el._id}</span>
                    <span>{el.title.replaceAll(keyword, `#@!${keyword}#@!`).split("#@!").map((el, index) => (
                        <span
                            key={`${el}_${index}`}
                            style={{ color: el === keyword ? "red" : "black" }}>
                            {el}
                        </span>
                    ))}</span>
                    <span>{el.writer}</span>
                </div>
            ))}
            {new Array(10).fill("페이지네이션").map((_, index) => ( // 쓰지않는 변수는 _ 로 명칭
                <button key={index + 1} onClick={onClickPage} id={String(index + 1)} >{index + 1} </button>
            ))}
        </div>
    )
}