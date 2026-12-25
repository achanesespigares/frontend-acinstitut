<script setup>
import { ref, computed } from "vue";
import { clases } from "../../comun/clases.js";
import Clase from "./Clase.vue";

const lista = ref(clases);
const total = computed(() => lista.value.reduce((a, c) => a + c.libres, 0));
</script>

<template>
  <h1>Sillas libres</h1>
  <p class="total">En el club quedan <b>{{ total }}</b></p>
  <div class="lista">
    <Clase v-for="c in lista" :key="c.nombre" :nombre="c.nombre" :libres="c.libres" @apuntar="c.libres--" />
  </div>
</template>
