import Link from "next/link";

export default function productsPage() {
    return (
        <>
            <div>게시글 목록입니다.</div>
            <Link href={"/products/1"}>1번 상품으로 이동</Link><br />
            <Link href={"/products/2"}>2번 상품으로 이동</Link><br />
            <Link href={"/products/3"}>3번 상품으로 이동</Link>
        </>
    )
}