<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
const goHome = () => {
  router.push({ name: "Pokemons" });
};
</script>
<template>
  <div class="container">
    <H1>404 - Not Found</H1>
    <button type="button" class="btn btn-outline-primary" @click="goHome">
      Go Home
    </button>
  </div>
</template>
