// 彩帶
function createConfetti() {
    for (let i = 0; i < 50; i++) {
      let c = document.createElement("div");
      c.classList.add("confetti");
      document.body.appendChild(c);
      c.style.left = Math.random() * window.innerWidth + "px";
      c.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
      c.style.animationDuration = (Math.random() * 3 + 2) + "s";
    }
  }
  
  // 氣球
  function createBalloons() {
    for (let i = 0; i < 10; i++) {
      let b = document.createElement("div");
      b.classList.add("balloon");
      document.body.appendChild(b);
      b.style.left = Math.random() * window.innerWidth + "px";
      b.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
      b.style.animationDuration = (Math.random() * 4 + 3) + "s";
    }
  }
  
  // 執行彩帶與氣球
  createConfetti();
  createBalloons();
  
// 設定每張圖片對應的外部網站
const externalLinks = {
    map: "https://www.figma.com/proto/7j69b1XQkathmPoSPcUWqY/birthday?node-id=19-73&p=f&t=5EF36L2reHMoCsmy-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1", 
    "2022": "https://www.figma.com/proto/7j69b1XQkathmPoSPcUWqY/birthday?node-id=41-432&p=f&t=5EF36L2reHMoCsmy-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1",
    "2023": "https://www.figma.com/proto/7j69b1XQkathmPoSPcUWqY/birthday?node-id=41-439&p=f&t=5EF36L2reHMoCsmy-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1",
    "2024": "https://www.figma.com/proto/7j69b1XQkathmPoSPcUWqY/birthday?node-id=41-442&p=f&t=5EF36L2reHMoCsmy-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1",
    "2025": "https://www.figma.com/proto/7j69b1XQkathmPoSPcUWqY/birthday?node-id=41-445&p=f&t=5EF36L2reHMoCsmy-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1"
  };
  
  // 綁定圖片點擊事件
  const imgs = document.querySelectorAll(".jump-img");
  imgs.forEach(img => {
    img.addEventListener("click", () => {
      const page = img.getAttribute("data-page"); // 例如 "2022.html"
      const key = page.replace(".html", "");      // 轉成 "2022"
  
      const choice = confirm("你想要前往時光相簿嗎？按取消可能觸發特別彩蛋。");
  
      if (choice) {
        // 如果有設定對應外部網站 → 打開
        if (externalLinks[key]) {
          window.open(externalLinks[key], "_blank");
        } else {
          alert("暫無可用的外部網站。");
        }
      } else {
        // 播放對應的影片頁面
        const videoPage = page.replace(".html", "-video.html");
        window.location.href = videoPage;
      }
    });
  });
  
  
  // 文字連結點擊提示
  const links = document.querySelectorAll(".link-btn");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // 阻止預設跳轉
      const url = link.getAttribute("href");
  
      const proceed = confirm(
        "此網站是本來的樣本，但由於目前技術待進步，因此還無法做出有效的功能，\n\n你要前往這個網站嗎？"
      );
  
      if (proceed) {
        window.open(url, "_blank"); // 按前往就開新分頁
      }
      // 按取消則不做任何事
    });
  });
  