"use client"

import { gql, useMutation } from "@apollo/client"
import { useRef, useState } from "react";

const UPLOAD_FILE = gql`
    mutation uploadFile($file: Upload!){
        uploadFile(file: $file){
            url
        }
    }
`

export default function ImageUploadPage() {
    const [uploadFile] = useMutation(UPLOAD_FILE);
    const [imageUrl, setImageUrl] = useState("");
    const fileRef = useRef(null);

    const onChangeFile = async (event) => {
        const file = event.target.files[0] // 배열로 들어오는 이유:  <input type="file" multiple /> 일 때, 여러게 드래그 가능 배열로 들어오는게 디폴트
        console.log(file)

        const result = await uploadFile({
            variables: { file }
        })
        console.log(result.data?.uploadFile.url);
        setImageUrl(result.data?.uploadFile.url);

    }

    const onClickImage = () => {
        fileRef.current?.click();
    }



    return (
        <>
            <div style={{ width: "100px", height: "100px", backgroundColor: "gray" }}
                onClick={onClickImage}
            >
                이미지선택
            </div>
            <input style={{ display: "none" }} type="file" name="" id="" onChange={onChangeFile} ref={fileRef} />
            <img src={`https://storage.googleapis.com/${imageUrl}`} alt="" />
        </>

    )
}