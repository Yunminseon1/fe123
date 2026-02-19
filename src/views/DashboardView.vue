<template>
  <AppLayout>
    <template #header>
      <div>
        <h1>ROI 대시보드</h1>
        <p class="subtitle">투자 효율과 직원 건강 관리 현황을 확인하세요</p>
      </div>
    </template>

    <!-- Welcome Banner -->
    <div class="welcome-banner">
      <div class="banner-content">
        <p class="banner-greeting">이번 달 특별 이벤트 안내</p>
        <h2 class="banner-title">
          우리 회사는 <strong>1000만원</strong>의 복지비를 투자하며,<br>
          직원들이 <strong>568건</strong> 운동했으므로,<br>
          <strong class="highlight">100%의 건강율을 달성했습니다.</strong>
        </h2>
      </div>
      <button class="btn btn-secondary">운동 내역 (바로가기)</button>
    </div>

    <!-- Stats Grid -->
    <div class="stats-grid mb-4">
      <div class="stat-card">
        <div class="stat-icon mint">💰</div>
        <div class="stat-content">
          <h3>1000만원</h3>
          <p>이번 달 투자 금액</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon blue">💪</div>
        <div class="stat-content">
          <h3>568건</h3>
          <p>총 운동 횟수</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon yellow">📅</div>
        <div class="stat-content">
          <h3>18만원</h3>
          <p>평균 한달 지출</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon red">⚠️</div>
        <div class="stat-content">
          <h3>0%</h3>
          <p>미참여 직원 비율</p>
        </div>
      </div>
    </div>

    <!-- Progress Sections -->
    <div class="row mb-4">
      <div class="col-6">
        <div class="card">
          <div class="card-header">
            <h3>🎯 직원 참여 현황</h3>
            <span class="badge">12 / 12명</span>
          </div>
          <div class="progress-item">
            <div class="progress-label">
              <span>참여율 100%</span>
              <span>완료: 100%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: '100%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-6">
        <div class="card">
          <div class="card-header">
            <h3>📊 운동 유형 분포</h3>
            <span>15종</span>
          </div>
          <div class="progress-list">
            <div class="progress-item">
              <div class="progress-label">
                <span>헬스장</span>
                <span>127건 (27%)</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: '27%' }"></div>
              </div>
            </div>
            <div class="progress-item">
              <div class="progress-label">
                <span>달리기</span>
                <span>115건 (25%)</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: '25%' }"></div>
              </div>
            </div>
            <div class="progress-item">
              <div class="progress-label">
                <span>필라테스</span>
                <span>201건 (43%)</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: '43%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Rankings -->
    <div class="row">
      <div class="col-6">
        <div class="card">
          <div class="card-header">
            <h3>⭐ 강사별 평가 지수</h3>
          </div>
          <div class="ranking-list">
            <div class="ranking-item">
              <div class="rank-badge gold">1</div>
              <div class="rank-info">
                <div class="rank-name">정아령</div>
                <div class="rank-detail">PT / 참여율 100%</div>
              </div>
              <div class="rank-score green">도달률 1단계 보유</div>
            </div>
            <div class="ranking-item">
              <div class="rank-badge silver">2</div>
              <div class="rank-info">
                <div class="rank-name">정향천행</div>
                <div class="rank-detail">필라테스 / 참여율 100%</div>
              </div>
              <div class="rank-score blue">보유 1단계</div>
            </div>
            <div class="ranking-item">
              <div class="rank-badge bronze">3</div>
              <div class="rank-info">
                <div class="rank-name">예이름</div>
                <div class="rank-detail">요가 / 참여율 84%</div>
              </div>
              <div class="rank-score gray">도달률 0.3배</div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-6">
        <div class="card">
          <div class="card-header">
            <h3>⏰ 최근 운동 기록</h3>
          </div>
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-icon">💪</div>
              <div class="activity-info">
                <div class="activity-name">아쿠아로빅</div>
                <div class="activity-detail">오전 07:14</div>
              </div>
              <div class="activity-count">매일: 45건</div>
            </div>
            <div class="activity-item">
              <div class="activity-icon">🏃</div>
              <div class="activity-info">
                <div class="activity-name">달리기</div>
                <div class="activity-detail">오전 10:22</div>
              </div>
              <div class="activity-count">주간: 30건</div>
            </div>
            <div class="activity-item">
              <div class="activity-icon">🧘</div>
              <div class="activity-info">
                <div class="activity-name">자텍타</div>
                <div class="activity-detail">자유시간</div>
              </div>
              <div class="activity-count">자택: 자택</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '../layouts/AppLayout.vue';
</script>

<style scoped>
.welcome-banner {
  background: linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%);
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.banner-greeting {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.banner-title {
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-primary);
}

.banner-title strong {
  color: var(--primary-color);
  font-weight: 700;
}

.banner-title .highlight {
  color: var(--primary-color);
}

.row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.col-6 {
  min-width: 0;
}

.badge {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
  background-color: #D1FAE5;
  padding: 4px 12px;
  border-radius: 12px;
}

.progress-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.progress-item {
  margin-bottom: 12px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
}

.progress-label span:first-child {
  font-weight: 500;
  color: var(--text-primary);
}

.progress-label span:last-child {
  color: var(--text-secondary);
  font-size: 13px;
}

.ranking-list,
.activity-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ranking-item,
.activity-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: var(--bg-gray);
  border-radius: 8px;
}

.rank-badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
}

.rank-badge.gold {
  background-color: #FEF3C7;
  color: #F59E0B;
}

.rank-badge.silver {
  background-color: #E5E7EB;
  color: #6B7280;
}

.rank-badge.bronze {
  background-color: #FECACA;
  color: #DC2626;
}

.rank-info {
  flex: 1;
}

.rank-name {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 2px;
}

.rank-detail {
  font-size: 12px;
  color: var(--text-secondary);
}

.rank-score {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
}

.rank-score.green {
  background-color: #D1FAE5;
  color: var(--primary-color);
}

.rank-score.blue {
  background-color: #DBEAFE;
  color: var(--secondary-color);
}

.rank-score.gray {
  background-color: #F3F4F6;
  color: var(--text-secondary);
}

.activity-icon {
  width: 40px;
  height: 40px;
  background-color: #D1FAE5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.activity-info {
  flex: 1;
}

.activity-name {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 2px;
}

.activity-detail {
  font-size: 12px;
  color: var(--text-secondary);
}

.activity-count {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}
</style>
