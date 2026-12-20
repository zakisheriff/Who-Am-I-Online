export const THEME_KEY = "waio-theme";

/** Runs before paint so the saved theme never flashes. */
export const themeBootScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="battleworld"||t==="matrix")document.documentElement.dataset.theme=t;}catch(e){}`;
