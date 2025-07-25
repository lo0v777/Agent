<script lang="ts">
  import { toggleTheme } from "@/store/settings";
  import MoonSvg from "@/assets/icons/moon.svg";
  import SunSvg from "@/assets/icons/sun.svg";
  export let src: string;
</script>

<header class="header">
  <div class="header__container">
    <img class="img-agent" {src} alt="Агент" />
    <label class="switch">
      <input class="switch__input" type="checkbox" on:change={toggleTheme} />
      <span class="switch__slider">
        <span class="icon icon--moon">
          <!-- луна -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20.5"
            height="20.5"
            viewBox="0.5 1 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-moon"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg
          >
        </span>
        <span class="icon icon--sun">
          <!-- солнце -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20.5"
            height="20.5"
            viewBox="0.3 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-sun"
            ><circle cx="12" cy="12" r="5"></circle><line
              x1="12"
              y1="1"
              x2="12"
              y2="3"
            ></line><line x1="12" y1="21" x2="12" y2="23"></line><line
              x1="4.22"
              y1="4.22"
              x2="5.64"
              y2="5.64"
            ></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"
            ></line><line x1="1" y1="12" x2="3" y2="12"></line><line
              x1="21"
              y1="12"
              x2="23"
              y2="12"
            ></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line
              x1="18.36"
              y1="5.64"
              x2="19.78"
              y2="4.22"
            ></line></svg
          >
        </span>
      </span>
    </label>
  </div>
</header>
