import { gql } from "@apollo/client";


export const 나의그래프큐엘셋팅 = gql`
# 변수의 타입 적는곳
mutation createBoard($mywriter: String, $mytitle: String, $mycontent: String){
#실제 우리가 전달할 변수 적는 것
  createBoard(writer: $mywriter, title: $mytitle, contents: $mycontent){
    number
    message
  }
}
`;

export const 나의그래프큐엘수정셋팅 = gql`
# 변수의 타입 적는곳
mutation updateBoard($mynumber: Int, $mywriter: String, $mytitle: String, $mycontent: String){
#실제 우리가 전달할 변수 적는 것
  updateBoard(number:$mynumber, writer: $mywriter, title: $mytitle, contents: $mycontent){
    number
    message
  }
}
`;

export const FETCH_BOARD = gql`
query fetchBoard($number: Int){
  fetchBoard(number: $number){
    number,writer,title,contents
  }
}
`;