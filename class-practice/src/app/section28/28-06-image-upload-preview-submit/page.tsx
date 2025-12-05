"use client"

import { gql, useMutation } from "@apollo/client"
import { Upload } from "antd"
import { useState } from "react"


const UPLOAD_FILE = gql`
    mutation uploadFile($file: Upload!){
        uploadFile(file: $file){
            url

        }
    }
`

const CREATE_BOARD = gql`
    mutation createBoard($createBoardInput: CreateBoardInput!){
        createBoard(createBoardInput: $createBoardInput){
            _id, writer, title, contents, images
        }
    }
`

export default function ImageUploadPage() {

    const [imageUrl, setImageUrl] = useState("")
    const [file, setFile] = useState("")

    const [uploadFile] = useMutation(UPLOAD_FILE)
    const [createBoard] = useMutation(CREATE_BOARD)

    const onChangeFile = (e) => {
        const file = e.target.files[0]

        // 1. 임시URL 생성-1 => 내 컴퓨터에서만 가능 (이미지주소: localhost로 시작함) - 용량 작음 (간단한 주소 형식)
        // const result = URL.createObjectURL(file)
        // console.log(result)
        // setImageUrl(result)

        // 2. 임시URL 생성-2 => 남의 컴퓨터에서도 가능 (이미지주소: file형태의 text로 되어있음) - 용량 큼(주소 자체가 이미지 사이즈, ex 5MB)
        const fileReader = new FileReader()
        fileReader.readAsDataURL(file)
        fileReader.onload = (e) => {
            console.log(e.target?.result)
            if (typeof e.target?.result == "string") {
                setImageUrl(e.target?.result)
                setFile(file)
            }
        }
    }

    const onclickSubmit = async () => {

        // 1. 이미지 등록
        const resultFile = await uploadFile({
            variables: { file }
        });

        const url = resultFile.data.uploadFile.url

        // 2. 게시글 등록
        const result = await createBoard({
            variables: {
                createBoardInput: {
                    writer: "라떼",
                    password: "1234",
                    title: "제목라떼",
                    contents: "내용라떼",
                    images: [url],
                }
            }
        })
        console.log(result)
    }

    return (

        <>
            <input type="file" onChange={onChangeFile} />
            <img src={imageUrl} />

            <button onClick={onclickSubmit}>게시글 등록하기</button>
        </>

    )

}