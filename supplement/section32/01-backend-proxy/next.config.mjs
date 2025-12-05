/** @type {import('next').NextConfig} */
const nextConfig = {
    // reatStrictMode: false
    // 중간에 주소를 가로채 특정 주소로 바꾸기
    rewrites() {
        return [
            {
                source: "/mynaver3",
                destination: "https://www.naver.com",
            }
        ]
    }
};

export default nextConfig;
