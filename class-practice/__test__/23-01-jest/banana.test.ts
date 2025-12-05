import { add } from "@/app/section23/23-01-jest/banana"

it("더하기 잘 되는지 테스트", () => {
    const result = add(1, 2)
    expect(result).toBe(3)

})