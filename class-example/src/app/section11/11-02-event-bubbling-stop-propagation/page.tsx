"use client"

import { gql, useQuery } from "@apollo/client"
import Checkbox from "./checkbox";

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

interface IFetchBoard {
    number: number, writer: string, title: string
}


export default function MapBoardDeletePage() {

    const { data } = useQuery(FETCH_BOARDS)

    // const onClickParent = (event) => {
    //     // event.target => 내가 클릭한 태그
    //     // event.currentTarget => 내 클릭이 버블링되어 부모꺼 onClick 실행되었을 때의 그 태그
    //     alert(`이 글의 작성자는 ${event.currentTarget.id} 입니다.`)
    // }

    const onClick1 = (event) => {

        alert("1번클릭")
    }

    const onClick4 = (event) => {
        alert("4번클릭")
    }

    const onClick5 = (event) => {
        alert("5번클릭")
    }

    return (
        <div>
            {data?.fetchBoards.map((el: IFetchBoard) => {

                return (
                    <div key={el.number} id={el.writer} onClick={onClick1}>
                        <Checkbox />
                        <span style={{ margin: "10px" }} onClick={onClick4}>{el.number}</span>
                        <span style={{ margin: "10px" }} onClick={onClick5}>{el.title}</span>
                        <span style={{ margin: "10px" }} >{el.writer}</span>

                    </div>
                )
            })}
        </div>
    )
}