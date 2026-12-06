<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

function goBack() {
  if (window.history.length > 1) {
    router.back();
  }
}
console.log(window.history);
</script>
<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card flat class="card text-center pa-8" max-width="480" width="100%">
      <v-avatar color="primary" size="100" class="mb-6" variant="tonal">
        <v-icon icon="mdi-lock-alert-outline" size="52" />
      </v-avatar>

      <h1 class="text-h5 font-weight-bold mb-4">
        Ops! Você não deveria estar aqui.
      </h1>

      <p class="text-body-1 text-medium-emphasis mb-8">
        Você não deveria estar acessando esta página. Mas sem problemas,
        acontece! Volte de onde parou e continue sua jornada.
      </p>

      <v-btn
        color="primary"
        prepend-icon="mdi-arrow-left"
        rounded="lg"
        size="large"
        @click="goBack"
      >
        Voltar de onde parei
      </v-btn>
    </v-card>
  </v-container>
</template>

<style>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
</style>
