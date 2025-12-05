import { CreateBoardCommentInput, CreateBoardInput } from "@/commons/graphql/graphql"
import z, { string } from "zod"


// 타입 O => 에디터 검사(빨간줄): 컴파일 시점
// export interface ISchema {
//     title: string
//     content: string
// }

export interface ISchema extends Pick<CreateBoardInput, "title" | "contents"> {
    // 1. hobby?: string  // 추가도 가능

    // 2. 가급적이면 Omit보단 Pick을 쓰자 (Omit 은 위험)

}

// 타입 X => 브라우저 검사(validation): 런타임 시점
export const schema = z.object({
    title: z.string().min(1, { message: "제목을 입력해주세요" }),
    contents: z.string().max(100, { message: "100자까지만 가능" }).min(1, { message: "내용을 입력해 주세요" }),

    // hobby: z.string().optional(),    // ? 있어도되고 없어도되고
    // email: z.string().email("이메일 형식에 적합하지 않습니다."),
    // password: z.string().min(4, { message: "비밀번호는 4자리 이상" }).max(15, { message: "비밀번호는 15자 이하" }),
    // phone: z.string().regex(/\d{3}-\d{4}-\d{4}/, { message: "휴대폰번호 형식에 맞지 않습니다." })

})