// 프로필 사진 클릭 시 모달 표시
document.getElementById("profileImg").addEventListener("click", function () {
  const modal = document.getElementById("modal");
  modal.classList.add("active");
});

// 모달 클릭 시 닫기
document.getElementById("modal").addEventListener("click", function (e) {
  if (e.target === this) {
    this.classList.remove("active");
  }
});

// 음악 재생 버튼 이벤트
document.getElementById("playMusic").addEventListener("click", function () {
  const audio = document.getElementById("audioPlayer");
  if (audio.paused) {
    audio.play();
    this.textContent = "음악 정지";
  } else {
    audio.pause();
    this.textContent = "음악 재생";
  }
});

// 내비게이션 링크 부드러운 스크롤
document.querySelectorAll("nav a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    targetElement.scrollIntoView({ behavior: "smooth" });
  });
});
