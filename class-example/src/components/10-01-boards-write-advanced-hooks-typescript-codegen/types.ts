import { FetchBoardQuery } from "@/commons/graphql/graphql"

export interface IBoardsWriteAdvancedProps {
    data? : FetchBoardQuery
    isEdit : boolean
}

export interface IMyvariables {
    mynumber : Number
    mywriter?: String
    mytitle?: String
    mycontent?: String 
}