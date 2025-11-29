const flower = document.getElementById("flower");
const petals = Array.from(flower.querySelectorAll(".petal"));

petals.forEach(petal => {
  petal.addEventListener("click", () => {
    if (petal.classList.contains("falling")) return;

    const n = 1 + Math.floor(Math.random() * 6); // 1..6 のどれか
    petal.classList.add("falling", `fall-${n}`);

    // 全部落ちたかチェック
    setTimeout(() => {
      const remaining = petals.some(el => !el.classList.contains("falling"));
      if (!remaining) flower.classList.add("withered");
    }, 1200);
  });
});
