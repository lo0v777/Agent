<script lang="ts">
    import type { IUiBtn } from '~/src/types/ui.types';


    export let props: IUiBtn
</script>

<button class="btn {props.className}">
    <slot></slot>
</button>
