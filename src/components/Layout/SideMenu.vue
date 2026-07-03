<template>
  <nav class="side-menu">
    <!-- TODO: ダッシュボード・勤怠一覧などのメニュー項目を実装する -->
    <router-link :to="{ name: 'Dashboard' }">ダッシュボード</router-link>
  </nav>
</template>

<script setup lang="ts"></script>

<style scoped>
.side-menu {
  width: 200px;
  padding: 1rem;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
