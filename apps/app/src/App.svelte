<script lang="ts">
  import Router from 'svelte-spa-router';
  import routes from './routes';

  import { settingsState } from './store/settings';
</script>

<main class="wrapper" id={$settingsState.theme}>
  <Router { routes } />
</main>
