<template>
  <AppLayout>
    <template #header>
      <div>
        <h1>운동 기록</h1>
        <p class="subtitle">직원들의 운동 인증 기록을 관리하세요</p>
      </div>
    </template>

    <div class="page-actions mb-3">
      <div class="filters">
        <select v-model="selectedDepartment" class="select">
          <option value="">전체 부서</option>
          <option v-for="dept in departments" :key="dept" :value="dept">
            {{ dept }}
          </option>
        </select>
        <select v-model="selectedEmployee" class="select">
          <option value="">전체 직원</option>
        </select>
      </div>
      <button class="btn btn-primary">
        <span>+</span> 운동 추가
      </button>
    </div>

    <div class="workout-summary mb-3">
      총 {{ workouts.length }}건의 운동 기록 ({{ departments.length }}개 부서)
      <div class="summary-actions">
        <button class="text-btn">모두 펼치기</button>
        <button class="text-btn">모두 접기</button>
      </div>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner-large"></div>
      <p>운동 기록을 불러오는 중...</p>
    </div>

    <div v-else class="departments-list">
      <div
        v-for="dept in departments"
        :key="dept"
        class="department-accordion"
      >
        <div class="accordion-header" @click="toggleDepartment(dept)">
          <div class="accordion-title">
            <div class="dept-icon">🏢</div>
            <div class="dept-info">
              <h3>{{ dept }}</h3>
              <p>{{ getWorkoutsByDept(dept).length }}건 · {{ getDeptTotal(dept) }}분</p>
            </div>
          </div>
          <div class="accordion-toggle">
            <span class="toggle-count">{{ getWorkoutsByDept(dept).length }}건</span>
            <span class="toggle-icon">{{ expandedDepts.has(dept) ? '▼' : '▶' }}</span>
          </div>
        </div>

        <div v-if="expandedDepts.has(dept)" class="accordion-content">
          <div
            v-for="workout in getWorkoutsByDept(dept)"
            :key="workout.id"
            class="workout-card"
          >
            <div class="workout-employee">
              <div class="workout-avatar" :style="{ backgroundColor: getAvatarColor(workout.employee) }">
                {{ getInitial(workout.employee) }}
              </div>
              <div class="workout-info">
                <div class="workout-name">{{ workout.employee }}</div>
                <div class="workout-type">{{ workout.type }}</div>
              </div>
            </div>
            <div class="workout-details">
              <div class="workout-duration">{{ workout.duration }}분</div>
              <div class="workout-date">{{ formatDate(workout.date) }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AppLayout from '../layouts/AppLayout.vue';
import { request } from '../api/http';

const workouts = ref([]);
const loading = ref(true);
const selectedDepartment = ref('');
const selectedEmployee = ref('');
const expandedDepts = ref(new Set(['개발팀'])); // 기본으로 개발팀 펼침

const departments = computed(() => {
  const depts = new Set(workouts.value.map(w => w.department));
  return Array.from(depts).sort();
});

const getWorkoutsByDept = (dept) => {
  return workouts.value.filter(w => w.department === dept);
};

const getDeptTotal = (dept) => {
  return getWorkoutsByDept(dept).reduce((sum, w) => sum + w.duration, 0);
};

const toggleDepartment = (dept) => {
  if (expandedDepts.value.has(dept)) {
    expandedDepts.value.delete(dept);
  } else {
    expandedDepts.value.add(dept);
  }
};

const getInitial = (name) => name?.charAt(0) || '?';

const getAvatarColor = (name) => {
  const colors = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];
  return colors[(name?.charCodeAt(0) || 0) % colors.length];
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const fetchWorkouts = async () => {
  try {
    loading.value = true;
    const response = await request('/api/workouts');
    workouts.value = response.map(w => ({
      id: w.id,
      employee: w.employee?.name || '익명',
      department: w.employee?.department?.name || '미정',
      type: w.workoutType || '운동',
      duration: w.caloriesBurned || 30,
      date: w.workoutDate
    }));
  } catch (err) {
    console.error('Failed to fetch workouts:', err);
    // Mock data
    workouts.value = [
      { id: '1', employee: '김개발', department: '개발팀', type: '헬스', duration: 79, date: '2026-02-12' },
      { id: '2', employee: '이코딩', department: '개발팀', type: '달리기', duration: 47, date: '2026-02-11' },
      { id: '3', employee: '박프론트', department: '개발팀', type: '필라테스', duration: 38, date: '2026-02-10' },
      { id: '4', employee: '김영업', department: '영업팀', type: '수영', duration: 40, date: '2026-02-12' },
      { id: '5', employee: '이세일즈', department: '영업팀', type: '요가', duration: 47, date: '2026-02-11' },
      { id: '6', employee: '경영지원', department: '경영지원팀', type: '헬스', duration: 38, date: '2026-02-10' },
      { id: '7', employee: '마케팅담', department: '마케팅팀', type: '달리기', duration: 40, date: '2026-02-09' },
    ];
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchWorkouts();
});
</script>

<style scoped>
.page-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.filters {
  display: flex;
  gap: 12px;
}

.workout-summary {
  background: white;
  padding: 16px 20px;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--text-secondary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.summary-actions {
  display: flex;
  gap: 16px;
}

.text-btn {
  background: none;
  border: none;
  color: var(--primary-color);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  padding: 0;
}

.text-btn:hover {
  text-decoration: underline;
}

.departments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.department-accordion {
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.accordion-header {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.2s;
}

.accordion-header:hover {
  background-color: var(--bg-gray);
}

.accordion-title {
  display: flex;
  align-items: center;
  gap: 16px;
}

.dept-icon {
  width: 48px;
  height: 48px;
  background-color: #D1FAE5;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.dept-info h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
}

.dept-info p {
  font-size: 14px;
  color: var(--text-secondary);
}

.accordion-toggle {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toggle-count {
  font-size: 14px;
  font-weight: 600;
  color: var(--primary-color);
}

.toggle-icon {
  font-size: 12px;
  color: var(--text-secondary);
}

.accordion-content {
  border-top: 1px solid var(--border-color);
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.workout-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: var(--bg-gray);
  border-radius: 8px;
}

.workout-employee {
  display: flex;
  align-items: center;
  gap: 12px;
}

.workout-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 16px;
}

.workout-name {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 2px;
}

.workout-type {
  font-size: 13px;
  color: var(--text-secondary);
}

.workout-details {
  text-align: right;
}

.workout-duration {
  font-weight: 600;
  font-size: 16px;
  color: var(--primary-color);
  margin-bottom: 2px;
}

.workout-date {
  font-size: 12px;
  color: var(--text-secondary);
}

.spinner-large {
  width: 48px;
  height: 48px;
  border: 4px solid var(--border-color);
  border-top-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}
</style>
