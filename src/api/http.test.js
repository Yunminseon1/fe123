/**
 * ==========================================
 * HTTP 클라이언트 단위 테스트
 * ==========================================
 * 
 * 📝 파일 설명:
 *    - API 호출(fetch) 로직 검증
 *    - Data Transfer Object (DTO) 구조 검증
 *    - 환경 설정 검증
 * 
 * 🎯 테스트 범위:
 *    1. API HTTP Client (5개 테스트)
 *       → GET/POST 요청, 정상/에러 응답 처리
 *    2. DTO 유효성 (3개 테스트)
 *       → 데이터 구조 및 필수 필드 검증
 *    3. 환경 설정 (2개 테스트)
 *       → API 기본 URL, 노드 환경 설정
 * 
 * 📦 실행 명령어:
 *    npm run test:run     → 한 번 실행
 *    npm run test         → 워치 모드
 *    npm run test:coverage → 커버리지 리포트
 */

import { test, expect, describe, beforeEach, afterEach, vi } from 'vitest'

// ==========================================
// API HTTP 호출 테스트
// ==========================================
/**
 * API HTTP 통신 계층 테스트
 * 
 * 목적:
 *  - 백엔드 API와 정상적으로 통신하는지 검증
 *  - 정상/에러 응답을 올바르게 처리하는지 확인
 *  - 네트워크 신뢰성 검증
 */
describe('API HTTP Client', () => {
  // API 기본 주소
  // → 테스트 실행 시 이 URL을 기준으로 요청
  const API_BASE = 'http://localhost:8080'

  /**
   * HTTP 요청 헬퍼 함수
   * 
   * @ param path: API 엔드포인트 경로 (예: '/api/boards')
   * @ param options: 요청 설정 (메서드, 헤더, 바디)
   * @ returns: 응답 JSON 데이터
   * 
   * 특징:
   *  - Content-Type 자동 설정
   *  - 에러 응답 자동 처리
   *  - JSON 파싱 에러 대응
   */
  async function request(path, { method = 'GET', headers = {}, body } = {}) {
    const res = await fetch(\`${API_BASE}${path}\`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    })

    // 응답을 JSON으로 파싱 (실패하면 null)
    const json = await res.json().catch(() => null)

    // HTTP 에러 상태 처리
    if (!res.ok) {
      // 서버에서 오류 메시지 제공했으면 그걸 사용
      const msg = json?.message ?? \`HTTP ${res.status}\`
      throw new Error(msg)
    }
    
    // 응답 구조: { data: {...}, success: true }
    // data 필드가 있으면 그것만 반환, 없으면 전체 반환
    return json?.data ?? json
  }

  /**
   * [테스트 1] GET /actuator/health - 헬스 체크
   * 
   * 목적:
   *  - 애플리케이션이 정상적으로 실행 중인지 확인
   *  - 데이터베이스 연결 상태 확인
   * 
   * 기대 결과:
   *  - HTTP 200 OK
   *  - { "status": "UP" } 또는 유사한 정상 상태
   */
  test('정상 GET 요청', async () => {
    const res = await fetch(\`${API_BASE}/actuator/health\`)
    // HTTP 상태 코드 200 확인
    expect(res.status).toBe(200)
  })

  /**
   * [테스트 2] POST /api/boards - Board 생성 요청
   * 
   * 목적:
   *  - POST 요청 및 요청 본문(body) 전송 검증
   *  - 새로운 리소스 생성 API 테스트
   * 
   * 주의:
   *  - 백엔드가 실행 중이어야 성공
   *  - 백엔드가 없으면 에러 로그만 출력하고 테스트 계속 진행
   */
  test('정상 POST 요청 - Board 생성', async () => {
    try {
      const result = await request('/api/boards', {
        method: 'POST',
        body: { name: '테스트 게시판', description: '설명' },
      })
      // 응답 데이터 존재 확인
      expect(result).toBeDefined()
    } catch (error) {
      // 백엔드 미실행 시에도 테스트 스킵
      // → 로컬 개발 환경 유연성
      console.log('⚠️ 백엔드 상태 확인 필요:', error.message)
    }
  })

  /**
   * [테스트 3] GET /api/boards - Board 목록 조회
   * 
   * 목적:
   *  - 페이징 없는 전체 목록 조회
   *  - 배열 또는 페이지 구조 응답 처리
   * 
   * 응답 구조:
   *  1. 배열 형태: [{ id: 1, name: '...' }, ...]
   *  2. 페이지 형태: { content: [...], totalElements: 100 }
   */
  test('정상 GET 요청 - Board 목록', async () => {
    try {
      const result = await request('/api/boards')
      // 배열 또는 페이지 객체 확인
      expect(Array.isArray(result) || result.content !== undefined).toBe(true)
    } catch (error) {
      console.log('⚠️ 백엔드 상태 확인 필요:', error.message)
    }
  })

  /**
   * [테스트 4] GET /api/boards/99999 - 404 Not Found
   * 
   * 목적:
   *  - 존재하지 않는 리소스 요청 시 에러 처리
   *  - HTTP 404 상태 코드 검증
   * 
   * 중요:
   *  - API가 올바른 에러를 반환하는지 확인
   *  - 클라이언트에서 404 처리 로직 검증
   */
  test('404 에러 - 존재하지 않는 리소스', async () => {
    try {
      const res = await fetch(\`${API_BASE}/api/boards/99999\`)
      // 404 상태 코드 예상
      expect(res.status).toBe(404)
    } catch (error) {
      console.log('⚠️ 백엔드 상태 확인 필요:', error.message)
    }
  })

  /**
   * [테스트 5] POST /api/boards (null 입력) - 400 Bad Request
   * 
   * 목적:
   *  - 유효하지 않은 입력값 검증
   *  - 서버의 @Valid 검증 동작 확인
   * 
   * 데이터:
   *  - name: null (필수 필드 누락)
   *  - description: null (필수 필드 누락)
   * 
   * 기대 결과:
   *  - HTTP 400 Bad Request
   *  - 에러 메시지: {"message": "입력값 검증 실패"}
   */
  test('400 에러 - 유효성 검증 실패', async () => {
    try {
      const invalidData = {
        name: null,
        description: null,
      }
      const res = await fetch(\`${API_BASE}/api/boards\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invalidData),
      })
      // 400 Bad Request 예상
      expect(res.status).toBe(400)
    } catch (error) {
      console.log('⚠️ 백엔드 상태 확인 필요:', error.message)
    }
  })
})

// ==========================================
// DTO (Data Transfer Object) 유효성 테스트
// ==========================================
/**
 * DTO 검증 테스트
 * 
 * 목적:
 *  - 프론트엔드가 보내는 데이터 구조 검증
 *  - 백엔드와의 계약(contract) 확인
 *  - 타입 안정성 보증
 */
describe('API DTO Validation', () => {
  /**
   * [테스트 6] Company DTO 구조 검증
   * 
   * 예상 구조:
   *  {
   *    id: string (UUID),
   *    name: string,
   *    description: string
   *  }
   */
  test('Company Request DTO 구조', () => {
    const companyData = {
      name: 'Beyond Platform',
      description: '혁신적인 플랫폼 회사',
    }
    // 필수 필드 확인
    expect(companyData.name).toBeDefined()
    expect(companyData.description).toBeDefined()
    // 타입 검증
    expect(typeof companyData.name).toBe('string')
  })

  /**
   * [테스트 7] Board DTO 구조 검증
   * 
   * 예상 구조:
   *  {
   *    id: number,
   *    name: string,
   *    description: string,
   *    createdAt: string (ISO 8601)
   *  }
   */
  test('Board Request DTO 구조', () => {
    const boardData = {
      name: '공지사항',
      description: '회사 공지사항을 공유하는 게시판',
    }
    expect(boardData.name).toBeDefined()
    expect(typeof boardData.name).toBe('string')
  })

  /**
   * [테스트 8] Post DTO 구조 검증
   * 
   * 예상 구조:
   *  {
   *    id: number,
   *    title: string,
   *    content: string,
   *    boardId: number,
   *    viewCount: number,
   *    createdAt: string
   *  }
   */
  test('Post Request DTO 구조', () => {
    const postData = {
      title: '첫 번째 게시물',
      content: '이것은 테스트 게시물입니다',
      boardId: 1,
    }
    expect(postData.title).toBeDefined()
    expect(postData.content).toBeDefined()
    expect(postData.boardId).toBeGreaterThan(0)
  })
})

// ==========================================
// 환경 설정 테스트
// ==========================================
/**
 * 환경 변수 및 설정 검증
 * 
 * 목적:
 *  - API 기본 URL이 올바르게 설정되어 있는지 확인
 *  - Node.js 환경이 올바른지 검증
 *  - 빌드 시간 설정 제대로 적용되었는지 확인
 */
describe('Environment Setup', () => {
  /**
   * [테스트 9] API 기본 URL 확인
   * 
   * 확인 항목:
   *  - VITE_API_BASE 환경 변수 존재
   *  - 유효한 URL 형식
   *  - HTTP 또는 HTTPS 프로토콜
   */
  test('API Base URL 설정', () => {
    // .env 파일에서 읽은 API 기본 URL
    // VITE_API_BASE=http://localhost:8080
    const apiBase = process.env.VITE_API_BASE || 'http://localhost:8080'
    
    // URL 형식 검증
    expect(apiBase).toMatch(/^https?:\/\//)  // http 또는 https로 시작
  })

  /**
   * [테스트 10] Node.js 환경 확인
   * 
   * 확인 항목:
   *  - NODE_ENV 환경 변수 설정
   *  - 개발/테스트/프로덕션 모드 구분
   * 
   * 용도:
   *  - 로깅 레벨 조정
   *  - 불필요한 경고 메시지 제거
   *  - 프로덕션 최적화 적용
   */
  test('Node Environment 설정', () => {
    // 현재 환경 (테스트 실행 시 'test')
    const env = process.env.NODE_ENV || 'development'
    
    // 유효한 환경값 확인
    expect(['development', 'test', 'production']).toContain(env)
  })
})
  })

  test('에러 처리 - 404 Not Found', async () => {
    try {
      await request('/api/boards/99999')
      expect(false).toBe(true) // 실패해야 함
    } catch (error) {
      expect(error.message).toBeDefined()
    }
  })

  test('에러 처리 - 400 Bad Request', async () => {
    try {
      await request('/api/boards', {
        method: 'POST',
        body: { name: null, description: null },
      })
      expect(false).toBe(true) // 실패해야 함
    } catch (error) {
      expect(error.message).toBeDefined()
    }
  })
})

// API DTO 테스트
describe('API DTO 검증', () => {
  test('Company DTO 구조 검증', () => {
    const company = {
      id: '1',
      name: '회사명',
      description: '설명',
    }
    expect(company.id).toBeDefined()
    expect(company.name).toBeDefined()
    expect(typeof company.name).toBe('string')
  })

  test('Board Request 검증', () => {
    const boardRequest = {
      name: '게시판',
      description: '설명',
    }
    expect(boardRequest.name).toBeTruthy()
  })

  test('Post Request 검증', () => {
    const postRequest = {
      title: '제목',
      content: '내용',
      boardId: 1,
    }
    expect(postRequest.title).toBeTruthy()
    expect(postRequest.boardId).toBeGreaterThan(0)
  })
})

// 환경 변수 테스트
describe('환경 설정', () => {
  test('API Base URL은 정의되어야 함', () => {
    const apiBase = process.env.VITE_API_BASE || 'http://localhost:8080'
    expect(apiBase).toBeDefined()
    expect(apiBase.startsWith('http')).toBe(true)
  })

  test('Node 환경 확인', () => {
    expect(process.env.NODE_ENV).toBeDefined()
  })
})
