<script setup>
import { RouterLink, RouterView } from "vue-router";
import HomeView from "./views/HomeView.vue";
</script>

<template>
  <div class="container">
    <div class="row">
      <nav class="navbar navbar-expand-lg navbar-light bg-white">
        <!-- Logo -->
        <RouterLink class="navbar-brand" to="/">
          <img
            src="@/assets/logo.svg"
            alt="Vue Logo"
            width="50"
            height="50"
            class="d-inline-block align-text-top me-2"
          />
          PokeAPI
        </RouterLink>

        <!-- Botón hamburguesa (móvil) -->
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menú -->
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/">Home</RouterLink>
              <RouterLink class="nav-link" to="/pokemons">Pokemons</RouterLink>
              <RouterLink class="nav-link" to="/favoritos">Favoritos</RouterLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  </div>
  <div class="container">
    <div class="row">
      <div class="col">
        <RouterView />
      </div>
    </div>
  </div>

</template>
