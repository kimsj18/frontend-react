"use client"
import { UpCircleOutlined } from '@ant-design/icons'

const onClickdelete = (event) => {
    // 대부분의 아이콘 라이브러리들은 <span/> 을 부모로 하여,
    // 내부의 아이콘 이미지가 자식으로 올라오기 때문에,
    // 이미지 클릭시, 자식의 클릭 이벤트가 부모로 전파되어 부모(<span/>)의 onClick이 실행됨!
    alert(`${event.target.id}를 정말로 삭제해?`) // 비어있음 => event,target: <svg/>

    alert(`${event.currentTarget.id}를 정말로 삭제해?`) // ID있음 => evetn.currentTarget: <span/>
}


export default function LibraryIconPage() {
    return <UpCircleOutlined id="삭제할게시글ID" onClick={onClickdelete} />
}