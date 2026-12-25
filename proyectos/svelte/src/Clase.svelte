<script>
  let { nombre, libres, alApuntar } = $props();
</script>

<article class="clase">
  <h2>{nombre}</h2>
  <p>Quedan <b>{libres}</b></p>
  <label>Tu nombre <input></label>
  <button disabled={libres === 0} onclick={alApuntar}>Apuntarme</button>
</article>
