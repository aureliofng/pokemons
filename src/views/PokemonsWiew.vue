<script setup>
import { RouterLink } from 'vue-router';
import { useGetData } from '../composables/getData';

const { getData, data, loading, error } = useGetData();

getData('https://pokeapi.co/api/v2/pokemon');
</script>
<template>
  <h1>Pokemons</h1>
  <div class="d-flex justify-content-left gap-3 mt-4 mb-4">
    <button
      :disabled="!data.previous"
      class="btn btn-outline-primary btn-lg"
      @click="getData(data.previous)"
    >
      ← Anterior
    </button>
    <button
      :disabled="!data.next"
      class="btn btn-outline-primary btn-lg"
      @click="getData(data.next)"
    >
      Siguiente →
    </button>
  </div>
  <div v-if="loading">Cargando...</div>
  <div class="alert alert-danger" v-if="error">{{ error }}</div>
  <ul class="list-group">
    <li
      class="list-group-item"
      v-for="pokemon in data.results"
      :key="pokemon.name"
    >
      <RouterLink :to="`/pokemons/${pokemon.name}`">{{
        $mayus(pokemon.name)
      }}</RouterLink>
    </li>
  </ul>
</template>
