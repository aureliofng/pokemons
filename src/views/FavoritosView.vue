<script setup>
import { useFavoritosStore } from '@/store/favoritos';
import { storeToRefs } from 'pinia';
import { RouterLink } from 'vue-router';

const favoritosStore = useFavoritosStore();
const { favoritos } = storeToRefs(favoritosStore);
const { eliminarFavorito } = favoritosStore;
</script>

<template>
  <h1>Favoritos</h1>

  <ul class="list-group mt-4" v-if="favoritos.length">
    <li
      class="list-group-item"
      v-for="pokemon in favoritos"
      :key="pokemon.name"
    >
      <div class="d-flex align-items-center mb-2 gap-3">
        <router-link :to="`/pokemons/${pokemon.name}`">
          {{ $mayus(pokemon.name) }}
        </router-link>
      </div>
      <div>
        <button
          class="btn btn-sm btn-danger"
          @click="eliminarFavorito(pokemon.id)"
        >
          Eliminar
        </button>
      </div>
    </li>
  </ul>

  <p v-else>No hay favoritos aún</p>
</template>
