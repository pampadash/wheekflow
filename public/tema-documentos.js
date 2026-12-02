// Compartilha somente a preferência visual com a aplicação.
try{const t=localStorage.getItem('wheekflow:theme');if(t==='light'||t==='dark'||t==='system')document.documentElement.dataset.theme=t}catch{}
