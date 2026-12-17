# Gongsamo_Server

공사모 백엔드 서버. Node + Express + TypeScript + MySQL + Prisma.

## 시작하기

```bash
npm install
cp .env.example .env   # DATABASE_URL 등을 채운다
npm run prisma:generate
npm run dev
```

- 상태 확인: `GET http://localhost:3000/api/v1/health`
- 타입 검사: `npm run typecheck`
- 빌드와 실행: `npm run build`, `npm start`

## 구조

```
src/
├── app.ts            Express 앱 설정
├── server.ts         서버 실행
├── routes.ts         /api/v1 라우터
├── config/           환경 변수 검증
├── common/errors/    공통 에러 처리
├── lib/              Prisma 클라이언트
└── modules/          기능별 폴더
prisma/schema.prisma  DB 모델
```
