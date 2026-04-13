# Jeonbuk AI HWPX Automation (HWPX Skill)

전북교육청 AI 정책 문서(HWPX) 자동화 도구 모음

## 구성

| 폴더/파일 | 설명 |
|---|---|
| `hwpx/` | HWPX 파일 조작 Python 스크립트 및 템플릿 |
| `hwpx-web/` | Vite 기반 프론트엔드 HWPX 생성 인터페이스 (Gemini/Claude/GPT 연동) |
| `hwpx-mcp/` | MCP(Model Context Protocol) 서버 – AI 에이전트 연동 |
| `hwpx.skill` | AntiGravity AI 스킬 정의 파일 |
| `hwpx_utils.py` | HWPX XML 조작 공통 유틸리티 |
| `hwpx_mcp_skill.md` | MCP 스킬 기술 문서 |

## 사용법

```bash
# hwpx-web 프론트엔드 실행
cd hwpx-web
npm install
npm run dev
```

```bash
# hwpx-mcp 서버 실행
cd hwpx-mcp
npm install
node server.js
```
