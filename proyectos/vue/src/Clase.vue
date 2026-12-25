<script setup>
defineProps(["nombre", "libres"]);
defineEmits(["apuntar"]);
</script>

<template>
  <article class="clase">
    <h2>{{ nombre }}</h2>
    <p>Quedan <b>{{ libres }}</b></p>
    <label>Tu nombre <input></label>
    <button :disabled="libres === 0" @click="$emit('apuntar')">Apuntarme</button>
  </article>
</template>
