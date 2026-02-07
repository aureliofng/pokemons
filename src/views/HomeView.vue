<script setup>
import { useContadorStore } from '@/store/counter.js';


const useContador = useContadorStore();
</script>
<template>
    <div class="container">
    <h1>Home</h1>
    <div>
        <p>Contador: {{ useContador.count }}</p>
        <p>Doble del contador: {{ useContador.double }}</p>
        <button @click="useContador.increment()">Incrementar</button>
        <button @click="useContador.decrement()">Decrementar</button>
    </div>
    </div>
</template>