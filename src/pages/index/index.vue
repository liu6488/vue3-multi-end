<template>
  <view class="welcome-page">
    <view class="header">
      <image src="/static/logo.png" class="logo" mode="aspectFit"></image>
      <text class="title">Welcome to vue3-multi-end</text>
      <text class="subtitle">一个现代化的跨平台移动应用</text>
    </view>

    <view class="content">
      <view class="tech-stack">
        <text class="section-title">技术栈</text>
        <view class="tech-grid">
          <view class="tech-item" v-for="tech in techStack" :key="tech.name">
            <text class="tech-name">{{ tech.name }}</text>
            <text class="tech-desc">{{ tech.description }}</text>
          </view>
        </view>
      </view>

      <view class="features">
        <text class="section-title">核心功能</text>
        <view class="feature-list">
          <view class="feature-item" v-for="feature in features" :key="feature.title">
            <text class="feature-icon">{{ feature.icon }}</text>
            <text class="feature-title">{{ feature.title }}</text>
            <text class="feature-desc">{{ feature.description }}</text>
          </view>
        </view>
      </view>

      <view class="navigation">
        <button class="nav-btn primary" @click="navigateToWebview">打开 WebView</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";

const techStack = ref([
  { name: "uni-app", description: "跨平台开发框架" },
  { name: "Vue 3", description: "渐进式JavaScript框架" },
  { name: "TypeScript", description: "JavaScript的超集" },
  { name: "Pinia", description: "Vue状态管理库" },
  { name: "uv-ui", description: "uni-app UI组件库" },
  { name: "Sass", description: "CSS预处理器" },
  { name: "Vite", description: "现代化的构建工具" }
]);

const features = ref([
  {
    icon: "🚀",
    title: "跨平台支持",
    description: "一套代码，多端运行，支持iOS、Android、H5等平台"
  },
  {
    icon: "🎨",
    title: "现代UI设计",
    description: "基于uv-ui组件库，提供美观的用户界面"
  },
  {
    icon: "📱",
    title: "WebView集成",
    description: "原生WebView嵌入，无缝加载Web内容"
  },
  {
    icon: "⚡",
    title: "高性能",
    description: "基于Vite构建，快速开发和热更新"
  }
]);

const navigateToWebview = () => {
  uni.navigateTo({
    url: '/pages/webview/index'
  });
};
</script>

<style scoped lang="scss">
.welcome-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  text-align: center;
  margin-bottom: 40px;

  .logo {
    width: 120px;
    height: 120px;
    margin-bottom: 20px;
    border-radius: 20px;
    background-color: rgba(255, 255, 255, 0.1);
    padding: 10px;
  }

  .title {
    display: block;
    font-size: 32px;
    font-weight: bold;
    color: #ffffff;
    margin-bottom: 10px;
  }

  .subtitle {
    display: block;
    font-size: 16px;
    color: rgba(255, 255, 255, 0.8);
  }
}

.content {
  width: 100%;
  max-width: 600px;
}

.tech-stack, .features {
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
  display: block;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;

  .tech-item {
    background-color: #f8f9fa;
    border-radius: 8px;
    padding: 12px;
    text-align: center;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-2px);
    }

    .tech-name {
      display: block;
      font-weight: 600;
      color: #667eea;
      margin-bottom: 4px;
      font-size: 14px;
    }

    .tech-desc {
      display: block;
      font-size: 12px;
      color: #666;
      line-height: 1.4;
    }
  }
}

.feature-list {
  .feature-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 16px;

    &:last-child {
      margin-bottom: 0;
    }

    .feature-icon {
      font-size: 24px;
      margin-right: 12px;
      margin-top: 2px;
    }

    .feature-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
      font-size: 16px;
      display: block;
    }

    .feature-desc {
      color: #666;
      font-size: 14px;
      line-height: 1.5;
      display: block;
    }
  }
}

.navigation {
  text-align: center;

  .nav-btn {
    background-color: #667eea;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 32px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background-color: #5a6fd8;
      transform: translateY(-2px);
    }

    &.primary {
      background-color: #667eea;

      &:hover {
        background-color: #5a6fd8;
      }
    }
  }
}
</style>
