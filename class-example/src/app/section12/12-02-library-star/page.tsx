"use client"

import React, { useState } from 'react';
import { Rate } from 'antd';


const App: React.FC = () => {
    const [value, setValue] = useState(3);

    // 1단계 방식
    const 함수 = (value: number) => {
        setValue(value) // 함수에 들어오는 변수 value를 사용
    }

    return (
        <>
            {/* 진짜 onChange */}
            {/* <button onChange={onChangeInput}></button> */}

            {/* antd 개발자가 만든 가짜 onChange */}
            <Rate onChange={함수} value={value} />
            <span>점수:{value} </span>

            <br /><br />


            {/* 2단계 방식  (유지보수어려움 추천X) */}
            <Rate onChange={(value: number) => {
                setValue(value)
            }} value={value} />
            <span>점수:{value} </span>

            <br /><br />

            {/* 3단계 방식*/}
            <Rate onChange={(value: number) => {
                return setValue(value)
            }} value={value} />
            <span>점수:{value} </span>
            <br /><br />

            {/* 4단계 방식*/}
            <Rate onChange={(value: number) => setValue(value)} value={value} />
            <span>점수:{value} </span>
            <br /><br />

            {/* 5단계 방식: setValue 뿐만 아니라 어떤 함수던 들어오는 변수와 들어가는 변수가 동일하면 생략가능 */}
            <Rate onChange={setValue} value={value} />
            <span>점수:{value} </span>




        </>
    );
};

export default App; 