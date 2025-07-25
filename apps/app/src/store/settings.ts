import { ETheme, type ISettingsState } from "@/types/state/settings.state";

import { writable } from "svelte/store";
import { onMount } from "svelte";


const initialState: ISettingsState = {
  theme: ETheme.light,
  apiRes: [],
};

export const settingsState = writable<ISettingsState>(initialState);

export const theme = writable<ETheme>(ETheme.light);

function applyBodyClass(themeValue: ETheme) {
  if (typeof document !== "undefined") {
    document.body.classList.remove(ETheme.light, ETheme.dark);
    document.body.classList.add(themeValue);
  }
}

if (typeof window !== "undefined") {
  theme.subscribe((value) => {
    applyBodyClass(value);
  });
}

export function toggleTheme() {
  theme.update((current) =>
    current === ETheme.light ? ETheme.dark : ETheme.light
  );
}

// settings for input_element to autoGrow
export function autoGrow(el: HTMLTextAreaElement) {
  el.style.height = "auto";
  const maxHeightStr = getComputedStyle(el).maxHeight;
  const maxHeight = maxHeightStr ? parseFloat(maxHeightStr) : Infinity;

  if (el.scrollHeight > maxHeight) {
    el.style.height = maxHeight + "px";
    el.style.overflowY = "auto";
  } else {
    el.style.height = el.scrollHeight + "px";
    el.style.overflowY = "hidden";
  }
}

//setting for enter_element and create send message func

export function handleEnterToSend(
  event: KeyboardEvent,
  callback: () => void
): void {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    callback();
  }
  
}


//setting for scroll down message
