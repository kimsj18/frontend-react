import Link from "next/link";

export default function AaaPage() {
    return (
        <>
            <div>Aaa 페이지입니다.</div>

            {/* SPA 방식 */}
            <Link href="/section04/04-01-bbb"><button>aaa페이지 이동</button></Link>


            {/* MPA 방식 */}
            <a></a>
        </>
    );
}