<script lang="ts">
  import { sendMessage } from "../../store/chat";
  import { autoGrow, handleEnterToSend } from "../../store/settings";

  let textarea: HTMLTextAreaElement;
  let message = "";

  async function onSend() {
    await sendMessage(message);
    message = "";
    textarea.style.height = "auto";
  }
  function onKeyDown(event: KeyboardEvent) {
    handleEnterToSend(event, onSend);
  }
</script>

<div class="footer">
  <textarea
    bind:this={textarea}
    bind:value={message}
    class="footer__element"
    placeholder="Спросите что-нибудь..."
    on:input={() => autoGrow(textarea)}
    on:keydown={onKeyDown}
  ></textarea>

  <button
    class="footer__button"
    on:click={onSend}
    aria-label="Отправить сообщение"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="feather feather-arrow-up-right"
    >
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  </button>
</div>
