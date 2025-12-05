"use client"

import { gql, useMutation, useQuery } from "@apollo/client"

const FETCH_BOARDS = gql`
    query{
        fetchBoards{
            number,
            writer,
            title,
            contents
        }
    }
`;

const DELETE_BOARD = gql`
    mutation  deleteBoard($number: Int){
        deleteBoard(number: $number){
            message
        }
    }
`


export default function MapBoardDeletePage() {


    const { data } = useQuery(FETCH_BOARDS)
    const [deleteBoard] = useMutation(DELETE_BOARD)
    console.log(data?.fetchBoards)

    const onClickDelete = async (event) => {
        await deleteBoard({
            variables: {
                number: Number(event.target.id)
            },
            refetchQueries: [
                { query: FETCH_BOARDS }
            ]
        })
    }

    return (
        <div>
            {data?.fetchBoards.map((el) => {
                // 1. key와 index
                //  => index는 게시글을 삭제하더라도, 다음 게시글이 올라오면서 기존 index와 동일한 값을 갖음
                //  => 따라서, 유일하지 않음

                // 2. Fragment <></>
                //  => 프레그먼트로 감싸는 경우, <div></div> 처럼 영역생성 X
                //  => 프레그먼트 사용법: <></>, <Fragment></Fragment>
                //  => 프레그먼트에 key 입력하려면? <Fragment key={?}></Fragment>

                return (
                    <div key={el.number}>
                        <span><input type="checkbox" /></span>
                        <span style={{ margin: "10px" }}>{el.number}</span>
                        <span style={{ margin: "10px" }}>{el.title}</span>
                        <span style={{ margin: "10px" }}>{el.title}</span>
                        <span>
                            <button id={el.number} onClick={onClickDelete}>삭제</button>
                        </span>
                    </div>

                )

            })}
        </div>
    )
}