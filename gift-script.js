// 點擊按鈕跳轉到驚喜頁面
document.getElementById("surpriseBtn").addEventListener("click", function() {
    window.location.href = "surprise.html";
  });
  
  // 產生彩帶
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
  
  // 產生氣球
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
  
  // 執行
  createConfetti();
  createBalloons();
  