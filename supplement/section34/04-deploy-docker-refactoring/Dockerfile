# 리팩토링

# 1. 운영체제 및 프로그램 설치하기(이미 리눅스, node, npm 등 모두 깔려있는 컴퓨터 설치하기)
FROM node:20

# 2. 내 컴퓨터의 폴더나 파일을 도커컴퓨터 안에 복사하기
#패키지만 먼저 카피 후 인스톨
COPY ./package.json /mydockerfolder/
COPY ./package-lock.json /mydockerfolder
WORKDIR /mydockerfolder/
RUN npm install

# 나머지 파일 카피
COPY . /mydockerfolder
RUN npm run build

# 3. 도커 컴퓨터 안에서 next.js 실행시키기
CMD npm run start

# docker build -> 실행 전단계 진행 (빌드까지)
# docker up -> 실행 (start)