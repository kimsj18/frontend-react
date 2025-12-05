import Link from "next/link";
import { useRouter } from "next/router";

export default function BoardsDetailPage() {
    const router = useRouter()

    return (
        <>
            {router.query.boardId}번 상세 페이지 입니다.
        </>
    )
}