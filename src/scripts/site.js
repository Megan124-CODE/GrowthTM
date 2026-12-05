const dialog = document.querySelector("dialog");
document.querySelectorAll("[data-report]").forEach(
  (button) =>
    (button.onclick = () => {
      const sheet = document.querySelector("#report-library").content.getElementById(button.dataset.report);
      const title = document.createElement("h2");
      title.id = "report-title";
      title.textContent = sheet.querySelector("summary small").textContent;
      const intro = document.createElement("p");
      intro.textContent = "Zotero · 高校研究小组采用计划";
      dialog
        .querySelector("article")
        .replaceChildren(
          title,
          intro,
          sheet.querySelector(".sheet-body").cloneNode(true),
        );
      dialog.showModal();
      dialog.scrollTop = 0;
      document.body.classList.add("reading");
    }),
);
dialog.querySelector("button").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    dialog.close();
});
dialog.onclose = () => document.body.classList.remove("reading");
const signature = document.querySelector(".signature");
signature.onpointermove = (e) => {
  const box = signature.getBoundingClientRect();
  signature.style.setProperty("--shine", e.clientX - box.left + "px");
};
document.querySelector("#wechat").onclick = async () => {
  const status = document.querySelector(".status");
  try {
    await navigator.clipboard.writeText("Megannn124");
    status.textContent = "微信号已复制，请打开微信添加朋友。";
  } catch {
    status.textContent = "复制失败，请允许浏览器访问剪贴板后重试。";
  }
};
let previouslyClosed = [];
window.addEventListener("beforeprint", () => {
  previouslyClosed = [...document.querySelectorAll("details:not([open])")];
  previouslyClosed.forEach((d) => (d.open = true));
});
window.addEventListener("afterprint", () =>
  previouslyClosed.forEach((d) => (d.open = false)),
);

const stageSequence = document.querySelector(".stage-sequence");
const stageHeading = stageSequence.querySelector(".head");
new ResizeObserver(() => {
  stageSequence.style.setProperty("--heading-height", stageHeading.offsetHeight + "px");
}).observe(stageHeading);
