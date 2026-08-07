const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const splash = document.getElementById("splash");
const app = document.getElementById("app");
const toast = document.getElementById("toast");
const installButton = document.getElementById("installButton");
const installSettings = document.getElementById("installSettings");

let deferredInstallPrompt = null;

function goTo(screenId){
  screens.forEach(screen => screen.classList.toggle("active", screen.id === screenId));
  navItems.forEach(item => item.classList.toggle("active", item.dataset.go === screenId));
  window.scrollTo({top:0, behavior:"smooth"});
}

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__lobosToast);
  window.__lobosToast = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => goTo(button.dataset.go));
});

document.getElementById("scanPrimary").addEventListener("click", () => {
  goTo("screenScanner");
  showToast("📷 Cámara QR preparada para la siguiente fase.");
});

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

async function requestInstall(){
  if(!deferredInstallPrompt){
    showToast("La instalación estará disponible cuando GitHub Pages publique la PWA completa.");
    return;
  }

  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
}

installButton.addEventListener("click", requestInstall);
installSettings.addEventListener("click", requestInstall);

if("serviceWorker" in navigator){
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.warn("Service Worker no registrado:", error);
    });
  });
}

window.addEventListener("load", () => {
  setTimeout(() => {
    app.classList.remove("app-hidden");
    splash.classList.add("hide");
  }, 1150);
});

console.log("🐺 Lobos HM5 PWA v1.1.0 iniciada.");
