"use client"

import { getInMemoryCacheMemoryInternals } from "@apollo/client/utilities/caching/getMemoryInternals"
// import { useFormContext } from "react-hook-form"
import styles from "./style.module.css"
import { FieldValues, FormState } from "react-hook-form"

interface IProps {
    formState: FormState<FieldValues>
    children: React.ReactNode
}


export default function MyButton(props: IProps) {
    // const { formState } = useFormContext() //useFormContext로 가져올수있다 (FormProvider로 감싸야함)(props로 안넘겨도 됨)




    return <button className={styles.mybutton} disabled={!props.formState.isValid} >{props.children}</button>



}