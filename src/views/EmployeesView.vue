<template>
  <AppLayout>
    <template #header>
      <div>
        <h1>직원 관리</h1>
        <p class="subtitle">등록된 직원 목록을 확인하세요</p>
      </div>
    </template>

    <!-- Stats -->
    <div class="stats-grid mb-3">
      <div class="stat-card">
        <div class="stat-icon mint">👥</div>
        <div class="stat-content">
          <h3>{{ employees.length }}</h3>
          <p>전체 직원</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon blue">🏢</div>
        <div class="stat-content">
          <h3>{{ departmentCount }}</h3>
          <p>부서 수</p>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters mb-3">
      <div class="filter-group">
        <div class="filter-item">
          <label>필터</label>
          <select v-model="selectedDepartment" class="select">
            <option value="">전체 부서</option>
            <option v-for="dept in departments" :key="dept" :value="dept">
              {{ dept }}
            </option>
          </select>
        </div>
      </div>

      <div class="search-group">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="이름 또는 이메일로 검색..."
          class="input search-input"
        >
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <div class="spinner-large"></div>
      <p>직원 정보를 불러오는 중...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error">
      <p>❌ {{ error }}</p>
    </div>

    <!-- Employees List -->
    <div v-else>
      <div v-for="dept in filteredDepartments" :key="dept" class="department-section">
        <div class="department-header">
          <div class="department-icon">🏢</div>
          <div class="department-info">
            <h3>{{ dept }}</h3>
            <p>{{ getEmployeesByDept(dept).length }}명</p>
          </div>
        </div>

        <div class="employees-grid">
          <div
            v-for="employee in getEmployeesByDept(dept)"
            :key="employee.id"
            class="employee-card"
          >
            <div class="employee-avatar" :style="{ backgroundColor: getAvatarColor(employee.name) }">
              {{ getInitial(employee.name) }}
            </div>
            <div class="employee-info">
              <h4>{{ employee.name }}</h4>
              <p>✉️ {{ employee.email }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredEmployees.length === 0" class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>검색 결과가 없습니다</p>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AppLayout from '../layouts/AppLayout.vue';
import { request } from '../api/http';

const employees = ref([]);
const loading = ref(true);
const error = ref('');
const selectedDepartment = ref('');
const searchQuery = ref('');

const departments = computed(() => {
  const depts = new Set(employees.value.map(emp => emp.department || '미정'));
  return Array.from(depts).sort();
});

const departmentCount = computed(() => departments.value.length);

const filteredEmployees = computed(() => {
  let result = employees.value;

  // Filter by department
  if (selectedDepartment.value) {
    result = result.filter(emp => emp.department === selectedDepartment.value);
  }

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(emp =>
      emp.name.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query)
    );
  }

  return result;
});

const filteredDepartments = computed(() => {
  const depts = new Set(filteredEmployees.value.map(emp => emp.department || '미정'));
  return Array.from(depts).sort();
});

const getEmployeesByDept = (dept) => {
  return filteredEmployees.value.filter(emp => (emp.department || '미정') === dept);
};

const getInitial = (name) => {
  return name ? name.charAt(0) : '?';
};

const getAvatarColor = (name) => {
  const colors = [
    '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6',
    '#EC4899', '#14B8A6', '#F97316', '#06B6D4', '#84CC16'
  ];
  const index = (name?.charCodeAt(0) || 0) % colors.length;
  return colors[index];
};

const fetchEmployees = async () => {
  try {
    loading.value = true;
    error.value = '';

    const response = await request('/api/employees');

    // Transform API response to match expected format
    employees.value = response.map(emp => ({
      id: emp.id,
      name: emp.name,
      email: emp.user?.email || `${emp.name}@techstart.com`,
      department: emp.department?.name || '미정',
      position: emp.position
    }));
  } catch (err) {
    console.error('Failed to fetch employees:', err);
    error.value = '직원 목록을 불러오는데 실패했습니다';

    // Fallback to mock data
    employees.value = [
      { id: '1', name: '김개발', email: '김개발@techstart.com', department: '개발팀' },
      { id: '2', name: '이코딩', email: '이코딩@techstart.com', department: '개발팀' },
      { id: '3', name: '박프론트', email: '박프론트@techstart.com', department: '개발팀' },
      { id: '4', name: '최백엔드', email: '최백엔드@techstart.com', department: '개발팀' },
      { id: '5', name: '정풀스택', email: '정풀스택@techstart.com', department: '개발팀' },
      { id: '6', name: '김영업', email: '김영업@techstart.com', department: '영업팀' },
      { id: '7', name: '이세일즈', email: '이세일즈@techstart.com', department: '영업팀' },
      { id: '8', name: '박게약', email: '박게약@techstart.com', department: '영업팀' },
      { id: '9', name: '경영지원', email: '경영지원@techstart.com', department: '경영지원팀' },
      { id: '10', name: '아쉐얼즈', email: '아쉐얼즈@techstart.com', department: '경영지원팀' },
      { id: '11', name: '이재무', email: '이재무@techstart.com', department: '경영지원팀' },
      { id: '12', name: '마케팅담', email: '마케팅담@techstart.com', department: '마케팅팀' },
    ];
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchEmployees();
});
</script>

<style scoped>
.filters {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 16px;
  align-items: flex-end;
}

.filter-group {
  display: flex;
  gap: 16px;
}

.filter-item {
  flex: 1;
  min-width: 200px;
}

.filter-item label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.search-group {
  flex: 1;
  max-width: 400px;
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

@keyframes spin {
  to { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 12px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state p {
  color: var(--text-secondary);
  font-size: 16px;
}
</style>
