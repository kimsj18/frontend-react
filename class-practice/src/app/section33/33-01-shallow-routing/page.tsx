// 서버컴포넌터 (use client 안붙이기)

import List from "@/components/33-01-shallow-routing/list";
import Pagination from "@/components/33-01-shallow-routing/pagination";
import Search from "@/components/33-01-shallow-routing/search";
import { gql, useQuery } from "@apollo/client"



export default function ShallowRoutingPage() {

    return (
        <div>
            <Search />
            <List />
            <Pagination />

        </div>
    )
}