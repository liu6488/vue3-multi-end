<template>
  <div class="container">
    <div
      class="chat-window"
      :style="{ marginTop: chatWindowTop, height: chatWindowHeight }"
    >
      <scroll-view scroll-y class="scroll" :scroll-with-animation="true" :scroll-into-view="scrollIntoView">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message', msg.sender === 'me' ? 'sent' : 'received']"
          :id="'msg-' + index"
        >
          <div class="bubble">{{ msg.text }}</div>
        </div>
      </scroll-view>
    </div>
    <div class="input-area" id="inputArea" :style="{ bottom: inputBottom }">
      <uv-input
        v-model="input"
        placeholder="有什么问题尽管问我"
        clearable
        shape="circle"
        :adjustPosition="false"
        border="none"
        @confirm="sendMessage"
        @keyboardheightchange="onKeyboardHeightChange"
      ></uv-input>
      <uv-icon
        name="arrow-up-fill"
        color="#000"
        size="26"
        @click="sendMessage"
      ></uv-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, getCurrentInstance } from "vue";
import { getDomInfoById } from "@/utils";
const chatWindowTop = ref(null);
const chatWindowHeight = ref(null);
const inputArea = ref(null);
const inputBottom = ref("0px");
// 页面
const instance = getCurrentInstance();

onMounted(async () => {
  const info = uni.getMenuButtonBoundingClientRect();
  chatWindowTop.value = info.bottom + "px";
  const position = await getDomInfoById(instance, "#inputArea");
  chatWindowHeight.value = position.top - info.bottom + "px";
});

const input = ref("");
const messages = ref([{ sender: "other", text: "你好，有什么可以帮忙的吗？" }]);
const scrollIntoView = ref("");
const sendMessage = () => {
  if (input.value.trim() !== "") {
    messages.value.push({ sender: "me", text: input.value });
    input.value = "";
    nextTick(() => {
      scrollIntoView.value = `msg-${messages.value.length - 1}`;
    });
    // 模拟对方回复
    setTimeout(() => {
      messages.value.push({ sender: "other", text: "好的，我知道了。" });
      nextTick(() => {
        scrollIntoView.value = `msg-${messages.value.length - 1}`;
      });
    }, 1000);
  }
};
//  监听键盘高度变化
const onKeyboardHeightChange = (event) => {
  inputBottom.value = `${event.detail.height}px`;
};
</script>

<style scoped lang="scss">
.container {
  height: 100vh;
  background-color: #eff0f5;
  color: #333;
  font-family: "Roboto", sans-serif;
  overflow: hidden;
}

.chat-window {
  padding: 0 24px;
  .scroll {
    height: 100%;
    .message {
      display: flex;
      margin-bottom: 10px;
    }
    .sent {
      justify-content: flex-end;
    }

    .received {
      justify-content: flex-start;
    }

    .bubble {
      // margin-left: 12px;
      // margin-right: 12px;
      max-width: 70%;
      padding: 10px;
      border-radius: 15px;
      background-color: #fff;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }

    .sent .bubble {
      background-color: #719847;
      color: #f8f7f0;
    }
  }
}

.input-area {
  position: fixed; // 改为固定定位
  transition: bottom 0.3s ease;
  left: 24px;
  right: 24px;
  padding: 12px 24px;
  border-radius: 25px;
  background-color: #fff;
  box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  max-width: 700px;
}
/* 适配iOS安全区域 */
@supports (margin-bottom: env(safe-area-inset-bottom)) {
  .input-area {
    margin-bottom: calc(env(safe-area-inset-bottom));
  }
}
</style>
