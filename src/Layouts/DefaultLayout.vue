<template>
  <div class="layout">
    <Header />
    <div class="body">
      <SideMenu />
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from "@/components/Layout/Header.vue";
import SideMenu from "@/components/Layout/SideMenu.vue";
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.body {
  flex: 1;
  display: flex;
  min-width: 0;
  overflow: hidden;
}

.content {
  flex: 1;
  min-width: 0;
  padding: 1rem;
  overflow: auto;
}
</style>
