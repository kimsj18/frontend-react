import { fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import JestUnitTestEventPage from "@/app/section23/23-03-jest-unit-test-event/page"

it("버튼 눌렀을때 카운트 올라가는지 확인", () => {
    render(<JestUnitTestEventPage />)

    fireEvent.click(screen.getByRole("count-button"))

    expect(screen.getByRole("count")).toHaveTextContent("1")

})