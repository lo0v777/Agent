<script lang="ts">
  import PngAgent from "@/assets/img/agent.png";
  import Body from "./Body.svelte";
  import Header from "./Header.svelte";
  import Footer from "./Footer.svelte";
</script>

<div class="agent__content">
  <Header src={PngAgent} />
  <Body />
  <Footer />
</div>
