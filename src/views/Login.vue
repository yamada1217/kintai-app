<template>
  <div class="login">
    <h1>ログイン</h1>
    <el-form :model="form" @submit.prevent="handleSubmit">
      <el-form-item label="メールアドレス">
        <el-input v-model="form.email" type="email" />
      </el-form-item>
      <el-form-item label="パスワード">
        <el-input v-model="form.password" type="password" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" native-type="submit">ログイン</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";

const router = useRouter();
const authStore = useAuthStore();

const form = reactive({
  email: "",
  password: "",
});

const handleSubmit = async () => {
  const success = await authStore.login(form.email, form.password);
  if (success) {
    router.push({ name: "Dashboard" });
  } else {
    ElMessage.error("メールアドレスまたはパスワードが正しくありません");
  }
};
</script>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
</style>
