import { register } from "module"
import { useForm } from "react-hook-form"
import { MyInput } from "."

export default {
    component: MyInput
}

export const Basic = {
    render: () => {

        // cosnt { register } = useForm()
        return <MyInput type="text" name="title" />
    }
}