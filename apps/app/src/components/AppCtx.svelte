<script lang="ts">
  import Header from "./Header.svelte";
  import Body from "./Body.svelte";
  import agentImg from "../assets/img/agent.png";
</script>

<div class="app" style="height: 1500px;">
  <Header src_img={agentImg} />
  <Body />
</div>

<style scoped>
</style>
