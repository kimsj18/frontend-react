
"use client"

import { gql, useMutation, useQuery } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import useBoardsWriteAdvanced from "./hooks";





export default function BoardsWriteAdvanced(props) {
    const {작성자변경하는기능, 제목변경하는기능, onChangeContent, onClickUpdate, onClickSubmit} = useBoardsWriteAdvanced()

    // 여기에 기능 작성하는 것도 가능함 => 하지만 안 할 뿐!


    return (
        <>
            작성자: <input type="text" onChange={작성자변경하는기능} defaultValue={props.data?.fetchBoard.writer} /><br />
            제목  : <input type="text" onChange={제목변경하는기능} defaultValue={props.data?.fetchBoard.title} /><br />
            내용  : <input type="text" onChange={onChangeContent} defaultValue={props.data?.fetchBoard.contents} /><br />
            <button onClick={props.isEdit ? onClickUpdate : onClickSubmit}>
                게시글 {props.isEdit ? "수정" : "등록"}하기
            </button>
        </>
    )

}