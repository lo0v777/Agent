import Agent from './pages/Agent.svelte';
import NotFounded from './pages/NotFounded.svelte';
import Error from './pages/Error.svelte';


export default {
    '/': Agent,
    '/error': Error,
    '*': NotFounded,
};

