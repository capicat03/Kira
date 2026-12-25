(() => {
  const g = document.getElementById("guia");
  if (!g || !g.showModal) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href$="/KiraSetup.exe"]');
    if (a && !g.contains(a)) setTimeout(() => { if (!g.open) g.showModal(); }, 350);      // la descarga ya empezó
    if (e.target === g) g.close();
  });
})();
