<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <div class="logo-large">📊</div>
        <h1>Pro-Fit 로그인</h1>
        <p class="subtitle">건강 관리 플랫폼에 오신 것을 환영합니다</p>
      </div>

      <div class="test-info">
        <strong>📝 테스트 계정 정보</strong>
        <p>이메일: admin@beyond.co.kr</p>
        <p>비밀번호: password123</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="input-group">
          <label for="email">이메일</label>
          <input
            type="email"
            id="email"
            v-model="form.email"
            placeholder="admin@beyond.co.kr"
            required
            class="input"
          >
        </div>

        <div class="input-group">
          <label for="password">비밀번호</label>
          <input
            type="password"
            id="password"
            v-model="form.password"
            placeholder="password123"
            required
            class="input"
          >
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? '로그인 중...' : '로그인' }}
        </button>
      </form>

      <div v-if="error" class="error-message">
        ❌ {{ error }}
      </div>

      <div v-if="successMessage" class="success-message">
        ✅ {{ successMessage }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { AuthApi } from '../api/auth.api';

const router = useRouter();

const form = ref({
  email: 'admin@beyond.co.kr',
  password: 'password123'
});

const loading = ref(false);
const error = ref('');
const successMessage = ref('');

const handleLogin = async () => {
  loading.value = true;
  error.value = '';
  successMessage.value = '';

  try {
    console.log('로그인 시도:', form.value);

    const response = await AuthApi.login(form.value.email, form.value.password);

    console.log('로그인 성공:', response);

    if (response.sessionId) {
      sessionStorage.setItem('sessionId', response.sessionId);
      sessionStorage.setItem('userId', response.userId);

      successMessage.value = '로그인 성공! 대시보드로 이동합니다...';

      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);
    }
  } catch (err) {
    console.error('로그인 실패:', err);
    error.value = err.message || '로그인에 실패했습니다';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 40px;
  width: 100%;
  max-width: 450px;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo-large {
  width: 64px;
  height: 64px;
  background-color: var(--primary-color);
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  margin-bottom: 16px;
}

.login-header h1 {
  font-size: 28px;
  margin-bottom: 8px;
}

.login-header .subtitle {
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 0;
}

.test-info {
  background: #fff3cd;
  border: 1px solid #ffc107;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  font-size: 13px;
  color: #856404;
}

.test-info strong {
  display: block;
  margin-bottom: 8px;
  color: #333;
}

.test-info p {
  margin: 4px 0;
}

.login-form {
  margin-bottom: 16px;
}

.btn-block {
  width: 100%;
  margin-top: 8px;
}

.spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  margin-top: 16px;
}

.success-message {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  margin-top: 16px;
}
</style>
