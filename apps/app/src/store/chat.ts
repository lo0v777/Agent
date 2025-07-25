import type { IChatState, IChatDialog } from '@/types/state/chat.state';
import { EDialogChatFrom } from '@/types/state/chat.state';
import { writable } from 'svelte/store';
import { scrollInfo } from '../types/state/chat.state';



const STORAGE_KEY = 'chatState';

function loadInitialState(): IChatState {
  if (typeof localStorage !== 'undefined') {
    const json = localStorage.getItem(STORAGE_KEY);
    if (json) {
      try {
        return JSON.parse(json);
      } catch {
      }
    }
  }
  return { dialog: [] };
}

const initialState = loadInitialState();

export const chatState = writable<IChatState>(initialState);

chatState.subscribe(state => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
});

export async function sendMessage(message: string): Promise<void> {
  const trimmed = message.trim();
  if (!trimmed) return;

  const userMessage: IChatDialog = {
    id: crypto.randomUUID(),
    from: EDialogChatFrom.self,
    message: trimmed,
  };

  chatState.update(state => ({
    dialog: [...state.dialog, userMessage],
  }));

  try {
    const res = await fetch('http://localhost:3000/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: trimmed }),
    });
    if (res.ok) {
      console.log('Сообщение отправлено успешно');
      scrollInfo.set(1);
      

    }
    const data = await res.json();

    const apiMessage: IChatDialog = {
      id: crypto.randomUUID(),
      from: EDialogChatFrom.api,
      message: data.received,
    };
    
    chatState.update(state => ({
      dialog: [...state.dialog, apiMessage],
    }));
    scrollInfo.set(0); 
  } catch (err) {
    console.error('Ошибка при отправке сообщения:', err);
  }
  
}
