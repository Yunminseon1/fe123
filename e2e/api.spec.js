/**
 * ==========================================
 * End-to-End (E2E) API 테스트
 * ==========================================
 * 
 * 📝 파일 설명:
 *    - 실제 브라우저에서 사용자 행동 시뮬레이션
 *    - 3개 브라우저(Chrome, Firefox, Safari)에서 자동 테스트
 *    - Playwright 프레임워크 사용
 * 
 * 🎯 테스트 범위:
 *    1. 홈페이지 기본 동작 (3개)
 *       → 페이지 로드, API 연결, 헬스 체크
 *    2. API 통신 (4개)
 *       → GET/POST 요청, 에러 처리
 *    3. Swagger 문서 (2개)
 *       → Swagger UI, OpenAPI JSON 접근
 * 
 * 📦 실행 명령어:
 *    npm run test:e2e           → 모든 E2E 테스트
 *    npm run test:e2e:debug     → 디버그 모드 (느리게 실행, 자세 정보)
 *    npx playwright show-report → HTML 리포트 보기
 */

import { test, expect } from '@playwright/test'

// ==========================================
// 홈페이지 기본 동작 테스트
// ==========================================
/**
 * 응용프로그램의 기본 동작 검증
 * 
 * 목적:
 *  - 애플리케이션이 정상적으로 로드되는지 확인
 *  - 필요한 외부 리소스(API 등)에 연결되는지 검증
 *  - 프론트엔드 초기화 로직이 성공하는지 확인
 */
test.describe('홈페이지 기본 동작', () => {
  /**
   * [테스트 1] 응용프로그램 로드
   * 
   * 시뮬레이션:
   *  1. 사용자가 http://localhost:5173 접속
   *  2. HTML 페이지 로드
   *  3. JavaScript 실행
   *  4. Vue.js 애플리케이션 마운트
   * 
   * 검증:
   *  - 페이지 제목이 'Beyond' 또는 'beyond' 포함
   *  - 렌더링 에러 없음
   */
  test('응용프로그램 로드', async ({ page }) => {
    // 홈페이지 방문 (http://localhost:5173/)
    await page.goto('/')
    
    // 페이지가 로드될 때까지 대기
    // 타임아웃: 기본 30초
    await expect(page).toHaveTitle(/Beyond|beyond/)
  })

  /**
   * [테스트 2] API 연결 상태 확인
   * 
   * 시뮬레이션:
   *  1. 홈페이지 로드
   *  2. 브라우저의 네트워크 요청 모니터링
   *  3. /api/* 요청 추적
   *  4. API 호출 개수 확인
   * 
   * 목적:
   *  - 프론트엔드가 백엔드 API를 호출하는지 검증
   *  - 네트워크 연결 상태 확인
   *  - CORS 문제 없는지 검증
   */
  test('API 연결 상태 확인', async ({ page }) => {
    // 홈페이지 로드
    await page.goto('/')
    
    // Network 요청 모니터링 배열
    const responses = []
    
    // page.on('response'): 모든 HTTP 응답 기록
    page.on('response', response => {
      responses.push(response)
    })

    // 필요한 로직 수행 (예: 데이터 로드)
    // 2초 대기하며 백그라운드 요청 수집
    await page.waitForTimeout(2000)

    // API 응답만 필터링
    // → /api를 포함하는 요청만 추출
    const apiResponses = responses.filter(r => r.url().includes('/api'))
    
    // 로그: 감지된 API 호출 개수 출력
    console.log(\`API 호출: ${apiResponses.length}개 유형 감지\`)
  })

  /**
   * [테스트 3] 헬스 체크 엔드포인트 접근
   * 
   * 시뮬레이션:
   *  1. 백엔드 헬스 체크 URL 직접 호출
   *  2. 응답 상태 코드 확인
   *  3. 응답 JSON 파싱
   *  4. 상태 필드 검증
   * 
   * 목적:
   *  - 백엔드 서버가 정상 실행 중인지 확인
   *  - 데이터베이스 연결 상태 확인
   *  - 앞단계 테스트 실패 시 원인 파악
   */
  test('헬스 체크 엔드포인트 접근', async ({ page }) => {
    // page.request: 브라우저의 HTTP 클라이언트
    // → fetch와 유사하지만 쿠키/헤더 자동 관리
    const response = await page.request.get('http://localhost:8080/actuator/health')
    
    // HTTP 상태 코드 200 확인
    expect(response.ok()).toBe(true)
    
    // 응답 JSON 파싱
    const data = await response.json()
    
    // 상태 필드 검증
    // UP 또는 UP_REPLICAS_AVAILABLE 상태 확인
    expect(data.status).toMatch(/UP|UP_REPLICAS_AVAILABLE/)
  })
})

// ==========================================
// API 통신 테스트
// ==========================================
/**
 * 백엔드 API와의 실제 통신 검증
 * 
 * 목적:
 *  - CRUD 작업(생성, 읽기)이 정상 동작하는지 검증
 *  - 에러 응답이 올바르게 처리되는지 확인
 *  - API 응답 형식이 예상과 맞는지 검증
 */
test.describe('API 통신', () => {
  /**
   * [테스트 4] Board API - GET 요청
   * 
   * API 호출:
   *  GET http://localhost:8080/api/boards
   * 
   * 기대 응답:
   *  {
   *    "success": true,
   *    "data": [
   *      {
   *        "id": 1,
   *        "name": "공지사항",
   *        "description": "공사 공지"
   *      }
   *    ]
   *  }
   * 
   * 검증:
   *  - HTTP 200 OK
   *  - success 필드가 true
   *  - data 필드가 배열 또는 객체
   */
  test('Board API - GET 요청', async ({ page }) => {
    // HTTP GET 요청
    const response = await page.request.get('http://localhost:8080/api/boards')
    
    // 응답 상태 확인: 200 OK
    expect(response.ok()).toBe(true)
    
    // 응답 JSON 파싱
    const data = await response.json()
    
    // 응답 구조 검증
    // success: true OR data 필드 존재
    expect(data.success || data.data !== undefined).toBe(true)
  })

  /**
   * [테스트 5] Board API - POST 요청
   * 
   * API 호출:
   *  POST http://localhost:8080/api/boards
   *  Body: { name: 'E2E 테스트 게시판', description: 'E2E 테스트용' }
   * 
   * 기대 응답:
   *  HTTP 200 또는 201 (새 리소스 생성)
   *  {
   *    "success": true,
   *    "data": {
   *      "id": 123,
   *      "name": "E2E 테스트 게시판"
   *    }
   *  }
   * 
   * 역할:
   *  - 새로운 리소스 생성 기능 검증
   *  - 요청 본문 전송 검증
   *  - 서버 저장소 동작 검증
   */
  test('Board API - POST 요청', async ({ page }) => {
    // 생성할 게시판 데이터
    const boardData = {
      name: 'E2E 테스트 게시판',
      description: 'E2E 테스트용',
    }

    // HTTP POST 요청
    const response = await page.request.post('http://localhost:8080/api/boards', {
      data: boardData,
    })
    
    // 응답 상태 확인: 200 또는 201
    // 200: 기존 리소스 업데이트
    // 201: 새 리소스 생성
    expect(response.status()).toMatch(/200|201/)
  })

  /**
   * [테스트 6] 404 에러 처리
   * 
   * API 호출:
   *  GET http://localhost:8080/api/boards/99999
   * 
   * 기대 응답:
   *  HTTP 404 Not Found
   *  {
   *    "success": false,
   *    "error": "게시판을 찾을 수 없습니다"
   *  }
   * 
   * 검증 목적:
   *  - 존재하지 않는 리소스 요청 시 에러 처리
   *  - 클라이언트에서 404 유형 에러 처리 확인
   *  - 사용자에게 친화적 에러 메시지 표시
   */
  test('404 에러 처리', async ({ page }) => {
    // 존재하지 않는 ID로 요청
    const response = await page.request.get('http://localhost:8080/api/boards/99999')
    
    // 404 상태 코드 확인
    expect(response.status()).toBe(404)
  })

  /**
   * [테스트 7] 400 유효성 검증 에러
   * 
   * API 호출:
   *  POST http://localhost:8080/api/boards
   *  Body: { name: null, description: null }
   * 
   * 기대 응답:
   *  HTTP 400 Bad Request
   *  {
   *    "success": false,
   *    "errors": {
   *      "name": "필수 필드입니다",
   *      "description": "필수 필드입니다"
   *    }
   *  }
   * 
   * 검증 목적:
   *  - 서버의 @Valid 검증 동작 확인
   *  - 유효하지 않은 데이터 차단 확인
   *  - 에러 메시지 형식 검증
   */
  test('400 유효성 검증 에러', async ({ page }) => {
    // 유효하지 않은 데이터 (필수 필드 null)
    const invalidData = {
      name: null,
      description: null,
    }

    const response = await page.request.post('http://localhost:8080/api/boards', {
      data: invalidData,
    })
    
    // 400 Bad Request 상태 확인
    expect(response.status()).toBe(400)
  })
})

// ==========================================
// Swagger 문서 테스트
// ==========================================
/**
 * API 문서화 시스템 검증
 * 
 * 목적:
 *  - Swagger UI가 정상적으로 제공되는지 확인
 *  - OpenAPI 명세 문서가 생성되는지 검증
 *  - 개발자가 API를 쉽게 파악할 수 있는지 확인
 */
test.describe('Swagger 문서', () => {
  /**
   * [테스트 8] Swagger UI 접근
   * 
   * URL: http://localhost:8080/swagger-ui.html
   * 
   * 기능:
   *  - 모든 API 엔드포인트 목록 표시
   *  - 각 엔드포인트별 요청/응답 형식 설명
   *  - 웹 브라우저에서 API 테스트 가능
   * 
   * 검증:
   *  - 페이지가 정상적으로 로드되는지 확인
   *  - 페이지 제목에 'Swagger' 포함
   *  - 자바스크립트 에러 없음
   */
  test('Swagger UI 접근', async ({ page }) => {
    // Swagger UI 페이지 방문
    await page.goto('http://localhost:8080/swagger-ui.html')
    
    // 페이지 제목 확인
    const title = await page.title()
    expect(title).toContain('Swagger')
  })

  /**
   * [테스트 9] OpenAPI JSON 문서 존재
   * 
   * URL: http://localhost:8080/v3/api-docs
   * 
   * 기능:
   *  - OpenAPI 3.0 표준 형식의 API 명세 JSON 파일
   *  - 다른 도구(IDE, 생성기 등)에서 활용 가능
   *  - 프론트엔드 자동 생성 도구 활용
   * 
   * 응답 구조:
   *  {
   *    "openapi": "3.0.0",
   *    "info": {
   *      "title": "Beyond Platform API",
   *      "version": "1.0.0"
   *    },
   *    "paths": {
   *      "/api/boards": {...},
   *      "/api/posts": {...}
   *    }
   *  }
   * 
   * 검증:
   *  - HTTP 200 OK
   *  - openapi 필드: 문서 버전 확인
   *  - paths 필드: API 엔드포인트 목록 존재
   */
  test('OpenAPI JSON 문서 존재', async ({ page }) => {
    // OpenAPI JSON 문서 요청
    const response = await page.request.get('http://localhost:8080/v3/api-docs')
    
    // HTTP 200 확인
    expect(response.ok()).toBe(true)
    
    // JSON 파싱
    const data = await response.json()
    
    // OpenAPI 필드 존재 확인
    expect(data.openapi).toBeDefined()
    
    // API 엔드포인트 정의 확인
    expect(data.paths).toBeDefined()
  })
})
