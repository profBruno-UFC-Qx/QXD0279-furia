<script setup lang="ts">
import { useStoreNotify } from "@/stores/StoreNotify";

const storeNotify = useStoreNotify();
</script>

<template>
  <Transition name="toast">
    <div
      v-if="storeNotify.active"
      class="toast"
      :class="storeNotify.type"
      role="alert"
      aria-live="assertive"
    >
      <span class="icon">
        <v-icon
          :icon="
            storeNotify.type === 'error'
              ? 'mdi-close-circle-outline'
              : 'mdi-check-circle-outline'
          "
          size="24"
        />
      </span>

      <span class="msg">{{
        storeNotify.message ? storeNotify.message : "Alguma coisa deu errado!"
      }}</span>
    </div>
  </Transition>
</template>

<style scoped>
.msg {
  font-size: 1.5rem;
}

.toast {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;

  display: flex;
  align-items: center;
  gap: 14px;

  min-width: 300px;
  max-width: calc(100vw - 32px);
  padding: 18px 22px;

  color: #fff;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.2px;

  box-shadow:
    0 10px 25px rgb(0 0 0 / 12%),
    0 3px 8px rgb(0 0 0 / 8%);

  backdrop-filter: blur(12px);
}

.error {
  background: #dc2626;
  border: 1px solid rgb(255 255 255 / 18%);
}

.alert {
  background: #15803d;
  border: 1px solid rgb(255 255 255 / 18%);
}

.toast-enter-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease-in;
}

.toast-enter-from {
  opacity: 0;
  transform: translate(-50%, -20px) scale(0.96);
}

.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -10px) scale(0.98);
}
</style>
