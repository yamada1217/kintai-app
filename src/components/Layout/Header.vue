<template>
  <header class="header">
    <span class="header__title">勤怠管理システム</span>
    <!-- TODO: ログインユーザー名の表示、ログアウトボタンなどを実装する -->
  </header>
</template>

<script setup lang="ts"></script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 1rem;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.header__title {
  font-weight: bold;
}
</style>
