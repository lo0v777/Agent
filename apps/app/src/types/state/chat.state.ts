import { writable } from 'svelte/store';

export const scrollInfo = writable(0);


export enum EDialogChatFrom {
    self = 'self',
    api = 'api'
}

export interface IChatDialog {
    id: string
    from: EDialogChatFrom
    message: string
}

export interface IChatState {
    dialog: IChatDialog[]
}
