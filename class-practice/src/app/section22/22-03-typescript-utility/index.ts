
export interface Iprofile {
    name: string
    age: number
    school: string
    hobby?: string
}

// 1. Partial 타입 => 수정하기에서 주로 사용 (모두 ? 로 )
type aaa = Partial<Iprofile>


// 2. Required 타입 (모두 필수로)
type bbb = Required<Iprofile>


// 3. Pick 타입
type ccc = Pick<Iprofile, "name" | "age">

// 5. Omit 타입
type ddd = Omit<Iprofile, "school">

// 4. 유틸리티타입 조합하기
type eee = Partial<Pick<Iprofile, "name" | "age">>
// type eee = Required<Pick<Iprofile, "name" | "age">>

// 6. Record 타입
type fff = "철수" | "영희" | "훈이";    // Union 타입
const child1: fff = "철수"  // 철수,영희, 훈이만 가능

const child2: string = "사과"   //string 은 다됨

type ggg = Record<fff, Iprofile>


// 7. 객체의 Key로 Union 타입 만들기
type hhh = keyof Iprofile
const mypropile: hhh = "name"


// 8. type vs interface 차이  => 핵심: interface 선언병합
export interface Iprofile {
    candy: number   // 선언병합으로 인해, name, age, school, hobby 에 candy 추가됨
}


// 9. 배운거 적용하기
const profile: Partial<Iprofile> = {
    candy: 10
}

