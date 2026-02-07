import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useFavoritosStore = defineStore('favoritos', () => {
  const favoritos = ref([]);

  if (localStorage.getItem('favoritos')) {
    favoritos.value = JSON.parse(localStorage.getItem('favoritos'));
  }

  function addFavorito(pokemon) {
    favoritos.value.push(pokemon);
    localStorage.setItem('favoritos', JSON.stringify(favoritos.value));
  }

  const eliminarFavorito = (id) => {
    favoritos.value = favoritos.value.filter((pokemon) => pokemon.id !== id);
    localStorage.setItem('favoritos', JSON.stringify(favoritos.value));
  };

  const buscarFavorito = (id) => {
    return favoritos.value.find((pokemon) => pokemon.id === id);
  };

  return {
    favoritos,
    addFavorito,
    eliminarFavorito,
    buscarFavorito,
  };
});
