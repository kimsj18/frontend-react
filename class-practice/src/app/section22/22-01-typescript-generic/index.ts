// 1. 문자/숫자/불린 (primitive 타입)
const getPrimitive = (arg1: string, arg2: number, arg3: boolean): [boolean, number, string] => {
    return [arg3, arg2, arg1]

}
const result1 = getPrimitive("철수", 123, true)


//
// 2. any 타입 => 그냥 자바스크립트랑 같음
const getAny = (arg1: any, arg2: any, arg3: any): [any, any, any] => {
    console.log(arg1 * 1000)    //철수 * 1000 ? 에러!
    return [arg3, arg2, arg1]
}
const result2 = getAny("철수", 123, true)

//
// 3. unknown 타입  => any 보단 안전
const getUnknown = (arg1: unknown, arg2: unknown, arg3: unknown): [unknown, unknown, unknown] => {
    if (typeof arg1 == "number") console.log(arg1 * 1000)    // 숫자만 곱할수있는데 뭔지모르니까(unknown) 에러 그래서 if문으로 먼저 검증

    return [arg3, arg2, arg1]
}
const result3 = getUnknown("철수", 123, true)


//
// 4. generic 타입
const getGeneric = <MyType1, MyType2, MyType3>(arg1: MyType1, arg2: MyType2, arg3: MyType3): [MyType3, MyType2, MyType1] => {

    return [arg3, arg2, arg1]
}
const result4 = getGeneric("철수", 123, true)


//
// 4. generic 타입 - 짧게
const getGeneric2 = <T1, T2, T3>(arg1: T1, arg2: T2, arg3: T3): [T3, T2, T1] => {

    return [arg3, arg2, arg1]
}
const result5 = getGeneric("철수", 123, true)


//
// 4. generic 타입 - 실무
const getGeneric3 = <T, U, V>(arg1: T, arg2: U, arg3: V): [V, U, T] => {

    return [arg3, arg2, arg1]
}
const result6 = getGeneric("철수", 123, true)


//
// 4. generic 타입 - 함수 선언식
function getGeneric4<T, U, V>(arg1: T, arg2: U, arg3: V): [V, U, T] {

    return [arg3, arg2, arg1]
}
const result7 = getGeneric("철수", 123, true)