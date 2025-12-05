"use client"

import { gql, useQuery } from "@apollo/client"

const FETCH_BOARD = gql`
query{
  fetchBoard(number:350){
    number,writer,title,contents
  }
}
`;

export default function StaticRoutionBoardMovedPage() {
    const { data } = useQuery(FETCH_BOARD)

    return (
        <>
            <div>350번 게시글 상세페이지입니다</div>
            <div>작성자: {data !== undefined ? data.fetchBoard.writer : "받는중.."} </div>
            <div>제목: {data && data.fetchBoard.title}</div>
            {/* 옵셔널체인 */}
            <div>내용: {data?.fetchBoard.contents}</div>
        </>

    )
}