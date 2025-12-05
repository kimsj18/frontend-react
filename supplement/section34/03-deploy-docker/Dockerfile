# 가상컴퓨터 도커 만드는 설명서
# 리눅스 우분투 설치 - FROM ubuntu:22.04
# node 설치
# npm 설치
# 내 컴퓨터에 있는 소스코드들 => 도커컴퓨터 안에 복사해서 넣기
# npm install
# npm build
# npm start

# 1. 운영체제 및 프로그램 설치
# FROM ubuntu:22.04

# RUN sudo apt install nodejs

# 1. 운영체제 및 프로그램 설치하기(이미 리눅스, node, npm 등 모두 깔려있는 컴퓨터 설치하기)
FROM node:20

# 2. 내 컴퓨터의 폴더나 파일을 도커컴퓨터 안에 복사하기
# RUN mkdir mydockerfolder => 아래에서 COPY할 때, 자동으로 만들어줌으로 굳이 필요 없음
COPY . ./mydockerfolder/
WORKDIR /mydockerfolder/
RUN npm install
RUN npm run build

# 3. 도커 컴퓨터 안에서 next.js 실행시키기
CMD npm run start
# docker images             -> 도커 이미지 확인
# docker-compose build      -> 이미지 빌드 / 실행 전단계 진행 (빌드까지)
# docker-compose up         -> 컨테이너 생성 + 실행 (start)
# docker-compose up -d      -> 백그라운드에서 실행
# docker-compose logs       -> 로그확인
# docker-compose logs -f    -> 로그 계속 확인
# docker-compose logs -f --tail=50 -> 최신로그 50개만 확인
# docker-compose stop       -> 백그라운드 실행 종료
# docker-compose down       -> 실행중인 컨테이너만 중지
# docker system prune -a    -> 컨테이너 + 네트워크 삭제