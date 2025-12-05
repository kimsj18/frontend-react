"use client"

import { gql, useQuery } from "@apollo/client"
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

export default function PaginationPage() {
    const { data, refetch } = useQuery(FETCH_BOARDS)
    const router = useRouter()

    const onClickMove = () => {
        router.push("/section25/25-01-fetch-policy-moved")

    }

    const onClickPage = (event) => {
        refetch({ page: Number(event.target.id) })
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
            <button onClick={onClickMove}>페이지 이동하기</button>
        </div>
    )
}