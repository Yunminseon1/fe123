<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo">
        <span class="logo-icon">📊</span>
        <div class="logo-text">
          <div class="logo-title">Pro-Fit</div>
          <div class="logo-subtitle">건강 관리 플랫폼</div>
        </div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <!-- 분석 섹션 -->
      <div class="nav-section">
        <div class="nav-section-title">분석</div>
        <router-link to="/dashboard" class="nav-item">
          <span class="nav-icon">📊</span>
          <span class="nav-text">ROI 대시보드</span>
        </router-link>
        <router-link to="/departments" class="nav-item">
          <span class="nav-icon">🏢</span>
          <span class="nav-text">부서별 랭킹</span>
        </router-link>
        <router-link to="/leaderboard" class="nav-item">
          <span class="nav-icon">📈</span>
          <span class="nav-text">직원 리더보드</span>
        </router-link>
      </div>

      <!-- 관리 섹션 -->
      <div class="nav-section">
        <div class="nav-section-title">관리</div>
        <router-link to="/workouts" class="nav-item">
          <span class="nav-icon">💪</span>
          <span class="nav-text">운동 기록</span>
        </router-link>
        <router-link to="/employees" class="nav-item">
          <span class="nav-icon">👥</span>
          <span class="nav-text">직원 관리</span>
        </router-link>
        <router-link to="/budgets" class="nav-item">
          <span class="nav-icon">💰</span>
          <span class="nav-text">복지 예산</span>
        </router-link>
      </div>

      <!-- 게시판 섹션 -->
      <div class="nav-section">
        <div class="nav-section-title">게시판</div>
        <router-link to="/boards/notice" class="nav-item">
          <span class="nav-icon">📢</span>
          <span class="nav-text">공지사항</span>
        </router-link>
        <router-link to="/boards/free" class="nav-item">
          <span class="nav-icon">💬</span>
          <span class="nav-text">자유게시판</span>
        </router-link>
      </div>
    </nav>

    <div class="sidebar-footer">
      <div class="footer-text">테크스타트 주식회사</div>
      <div class="footer-date">{{ currentYear }}년 {{ currentMonth }}월</div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue';

const currentYear = computed(() => new Date().getFullYear());
const currentMonth = computed(() => new Date().getMonth() + 1);
</script>

<style scoped>
.sidebar {
  width: 240px;
  background-color: var(--sidebar-bg);
  height: 100vh;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border-color);
  position: sticky;
  top: 0;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background-color: var(--primary-color);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.logo-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

.logo-subtitle {
  font-size: 12px;
  color: var(--text-secondary);
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 16px 0;
}

.nav-section {
  margin-bottom: 24px;
}

.nav-section-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 8px 20px;
  margin-bottom: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  color: var(--text-primary);
  text-decoration: none;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

.nav-item:hover {
  background-color: rgba(16, 185, 129, 0.1);
  border-left-color: var(--primary-color);
}

.nav-item.router-link-active {
  background-color: var(--primary-color);
  color: white;
  border-left-color: var(--primary-hover);
}

.nav-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}

.nav-text {
  font-size: 14px;
  font-weight: 500;
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.footer-text {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.footer-date {
  font-size: 11px;
  color: var(--text-secondary);
}
</style>
