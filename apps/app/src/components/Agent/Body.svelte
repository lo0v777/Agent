<script lang="ts">
  import { chatState } from '../../store/chat';
  import { EDialogChatFrom } from '../../types/state/chat.state';
  import { derived } from 'svelte/store';

  const dialog = derived(chatState, $chatState => $chatState.dialog);
</script>

<div class="chat">
  <div class="chat__window">
    {#each $dialog as msg}
      <div
        class="chat__message {msg.from === EDialogChatFrom.self ? 'chat__message--user' : 'chat__message--api'}"
      >
        <span class="chat__message-text">{msg.message}</span>
      </div>
    {/each}
  </div>
</div>
