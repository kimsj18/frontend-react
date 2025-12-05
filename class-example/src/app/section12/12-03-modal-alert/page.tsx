"use client"

import { Modal } from 'antd'
import { buffer } from 'stream/consumers'

export default function ModalAlertPage() {

    const onClickSuccess = () => {
        Modal.success({content: "게시글등록에 성공했습니다."})
    }

    const onClickError = () => {
        Modal.error({content: "비밀번호가 틀렸습니다."})
    }


    return (
        <>
            <button onClick={onClickSuccess}>성공</button><br />
            <button onClick={onClickError}>실패</button>
        </>
    )
}