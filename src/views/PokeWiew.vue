<script setup>
import { useGetData } from '../composables/getData';
import { useRoute } from 'vue-router';
import { useFavoritosStore } from '@/store/favoritos';

const route = useRoute();
const { addFavorito, buscarFavorito } = useFavoritosStore();

const { getData, data, loading, error } = useGetData();

const agregarAFavoritos = () => {
  if (data.value) {
    addFavorito(data.value);
  }
};

getData(`https://pokeapi.co/api/v2/pokemon/${route.params.name}`);
</script>

<template>
  <div class="container py-5">
    <div class="alert alert-danger" v-if="error">{{ error }}</div>

    <div v-if="loading" class="text-center">
      <div class="spinner-border text-primary"></div>
    </div>

    <div v-else-if="data" class="card shadow-sm">
      <img
        :src="data.sprites?.other?.dream_world?.front_default"
        class="card-img-top"
        style="object-fit: contain; height: 250px"
      />

      <div class="card-body text-center">
        <h1 class="h3">Pokémon: {{ $mayus(data.name) }}</h1>

        <button
          class="btn mt-3"
          :class="buscarFavorito(data.id) ? 'btn-secondary' : 'btn-primary'"
          :disabled="buscarFavorito(data.id)"
          @click="agregarAFavoritos"
        >
          {{ buscarFavorito(data.id) ? 'En Favoritos' : 'Agregar a Favoritos' }}
        </button>
      </div>
    </div>

    <div v-else class="text-danger">Pokémon no encontrado</div>
  </div>
</template>
