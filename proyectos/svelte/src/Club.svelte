<script>
  import { clases } from "../../comun/clases.js";
  import Clase from "./Clase.svelte";

  let lista = $state(clases);
  let total = $derived(lista.reduce((a, c) => a + c.libres, 0));
</script>

<h1>Sillas libres</h1>
<p class="total">En el club quedan <b>{total}</b></p>
<div class="lista">
  {#each lista as c (c.nombre)}
    <Clase nombre={c.nombre} libres={c.libres} alApuntar={() => c.libres--} />
  {/each}
</div>
