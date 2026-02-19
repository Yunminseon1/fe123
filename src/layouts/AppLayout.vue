<template>
  <div class="app-container">
    <Sidebar />
    <main class="main-content">
      <div class="content-header">
        <div class="header-left">
          <slot name="header"></slot>
        </div>
        <div class="header-right">
          <button class="theme-toggle" @click="toggleTheme">
            {{ isDark ? '☀️' : '🌙' }}
          </button>
          <button class="user-menu" @click="handleLogout">
            <span class="user-initial">{{ userInitial }}</span>
          </button>
        </div>
      </div>
      <slot></slot>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Sidebar from './Sidebar.vue';

const router = useRouter();
const isDark = ref(false);

const userInitial = computed(() => {
  // Get user info from session storage if available
  return 'S';
});

const toggleTheme = () => {
  isDark.value = !isDark.value;
  // Implement theme switching logic
};

const handleLogout = () => {
  sessionStorage.removeItem('sessionId');
  router.push('/login');
};
</script>

<style scoped>
.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.theme-toggle {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: all 0.2s;
}

.theme-toggle:hover {
  background-color: var(--bg-gray);
}

.user-menu {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--primary-color);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.2s;
}

.user-menu:hover {
  background-color: var(--primary-hover);
}
</style>
