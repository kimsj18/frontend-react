import Link from "next/link";

export default function BbbPage() {
    return (
        <>
            <div>Bbb 페이지입니다.</div>

            {/* SPA 방식 */}
            <Link href={"/section04/04-01-aaa"}>Aaa 페이지로 이동할래</Link>

            {/* MPA 방식 */}
            <a></a>
        </>
    );
}