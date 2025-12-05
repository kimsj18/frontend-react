"use client"

export default function List(props) {
    return (

        <div>
            {props.data?.map((el, index) => (
                <div key={el._id}>
                    <span>{el._id}</span>
                    <span>{el.title}</span>
                    <span>{el.writer}</span>
                </div>
            ))}
        </div>
    )
}
