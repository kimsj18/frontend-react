import { DataSource } from "typeorm";
import { Board } from "./board.postgres";

import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// API Docs 만들기
const typeDefs = `#graphql

input CreateBoardInput{
  witer: String
  title: String
  content: String
}

  type MyBoard {
    number: Int
    writer: String
    title: String
    content: String
  }
  type Query{
    fetchBoards: [MyBoard]
  }

  type Mutation {
    # createBoard(writer: String, title: String, contents: String): String

    # 실무방식
    createBoard(createBoardInput: CreateBoardInput): String
  }
`;

// API 만들기
const resolvers = {
  Query: {
    fetchBoards: async () => {
      const result = await Board.find();
      return result;
    },

    // 한개만 꺼내기
    fetchBoard: async (parent: any, args: any, context: any, info: any) => {
      const result = await Board.findOne({
        where: {
          number: args.number,
        },
      });
      return result;
    },
  },

  Mutation: {
    // createBoard: async (parent: any, args: any, context: any, info: any) => {
    //   await Board.insert({
    //     // writer: args.writer,
    //     // title: args.title,
    //     // content: args.contents,
    //     ...args,
    //   });
    //   return "등록 성공!";
    // },

    // 실무방식
    createBoard: async (parent: any, args: any, context: any, info: any) => {
      await Board.insert({
        // writer: args.creatBoardInput.writer,
        // title: args.creatBoardInput.title,
        // content: args.creatBoardInput.contents,
        ...args.creatBoardInput,
      });
      return "등록 성공!";
    },

    //수정하기
    updateBoard: async (parent: any, args: any, context: any, info: any) => {
      await Board.update({ number: args.number }, { writer: "영희" });
    },

    //삭제하기
    deleteBoard: async (parent: any, args: any, context: any, info: any) => {
      await Board.delete({ number: args.number }); //해당 게시글 삭제
      // Board.update({number: args.number}, {isDeleted: true});  // 삭제여부 (소프트삭제)
      // Board.update({ number: args.number }, { DeletedAt: new Date() }); // 삭제일로 삭제여부와 삭제일까지 (소프트삭제))
    },
  },
};

const 서버설정 = new ApolloServer({
  // typeDefs: typeDefs,
  // resolvers: resolvers,
  typeDefs,
  resolvers,
});

const 내DB연결설정 = new DataSource({
  type: "postgres",
  host: "34.64.158.127",
  port: 5020,
  username: "postgres",
  password: "postgres2025",
  database: "postgres",
  entities: [Board],
  synchronize: true,
  logging: true,
});

내DB연결설정
  .initialize()
  .then(() => {
    console.log("DB접속에 성공");

    // DB 접속해 놓고, 24시간 작동
    startStandaloneServer(서버설정).then(() => {
      console.log("그래프큐엘 백엔드서버가 정상적으로 실행되었습니다."); // 포트: 4000
    });
  })
  .catch((error) => {
    console.log("DB접속에 실패했습니다.");
    console.log("원인: " + error);
  });
