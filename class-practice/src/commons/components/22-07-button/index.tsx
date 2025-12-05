"use client"

// import { useFormContext } from "react-hook-form"
import styles from "./style.module.css"

export default function MyButton(props) {
    // const { formState } = useFormContext() //useFormContext로 가져올수있다 (FormProvider로 감싸야함)(props로 안넘겨도 됨)




    return <button className={styles.mybutton} disabled={!props.formState.isValid} >게시글 등록하기</button>



}