"use client"

import * as PortOne from "@portone/browser-sdk/v2";
import { v4 } from "uuid"

export default function PaymentPage() {


    const onClickPayment = async () => {
        const response = await PortOne.requestPayment({
            // Store ID 설정
            storeId: "store-050e6920-d333-440c-9e4b-1c65f770ca7c",
            // 채널 키 설정
            channelKey: "channel-key-0958e46c-f04a-48db-ba82-4732c99e3b05",
            paymentId: `payment-${v4()}`,
            orderName: "컴퓨터",
            totalAmount: 500000,
            currency: "CURRENCY_KRW",
            payMethod: "EASY_PAY",
            customer: {
                fullName: "철수",
                phoneNumber: "010-1234-1234",
                email: "a@a.com",
                address: {
                    country: "COUNTRY_KR",
                    addressLine1: "서울시 ....",
                    addressLine2: "10호"
                },
                zipcode: "1111",
            },
            redirectUrl: "http://localhost:3000/section27/27-01-payment"
        });
        console.log(response)

        // 백엔드에 저장하기 => 숙제API에서 사용(주의: notion 수업자료에 있는 storeID, channelKey 로 변경하기) => 실제 백엔드에서 결제상태를 검증하기 때문
        // createPointTransactionOfLoading(paymentId: ...)
    }

    return (
        <>
            <button onClick={onClickPayment}>결제하기</button>
        </>
    )
}