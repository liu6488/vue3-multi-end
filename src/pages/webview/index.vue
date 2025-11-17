<template>
  <web-view :src="target"></web-view>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const target = ref("");

onMounted(() => {
  // 假设从路由参数中获取目标 URL
  // const url = decodeURIComponent(uni.getStorageSync('url') || '');
});
</script>

<style lang="scss" scoped>
/* 添加一些基本样式 */
web-view {
  width: 100%;
  height: 100vh;
}
</style>
