// app.js : 살아 움직이는 영화 보드(데이터 ⇒ getView ⇒ renderCards)
// 작성자 : 정수혁(2651064)

// ===== 함수 =====

// posterUrl : 포스터 경로, 크기(예: "w342") ⇒ TMDB 포스터 이미지 주소
function posterUrl(path, size) {
  return "https://image.tmdb.org/t/p/" + size + path;
}

// formatNumber : 숫자 ⇒ 천 단위 쉼표가 들어간 글자(예: 2268268 ⇒ "2,268,268")
function formatNumber(n) {
  return n.toLocaleString("ko-KR");
}

// search : 영화 배열, 검색어 ⇒ 제목에 검색어가 든 영화 배열(대소문자, 앞뒤 공백 무시)
function search(list, keyword) {
  const word = keyword.trim().toLowerCase();
  const result = [];
  for (const m of list) {
    if (m.title.toLowerCase().includes(word)) {
      result.push(m);
    }
  }
  return result;
}

// sortBy : 영화 배열, 기준 이름("rating", "year", "title"), 큰 값 먼저 여부 ⇒ 정렬한 새 배열(원본은 그대로)
function sortBy(list, key, desc) {
  const copy = list.slice();
  copy.sort(function (a, b) {
    let diff;
    if (key === "title") {
      diff = a.title.localeCompare(b.title, "ko");
    } else {
      diff = a[key] - b[key];
    }
    return desc ? -diff : diff;
  });
  return copy;
}

// getView : 없음 ⇒ 검색 ⇒ 보기 필터 ⇒ 정렬을 차례로 적용한 영화 배열
function getView() {
  const keyword = document.getElementById("q").value;
  const key = document.getElementById("sort").value;
  const type = document.querySelector('input[name="type"]:checked').value;

  let list = search(movies, keyword);
  if (type !== "all") {
    list = list.filter(m => m.type === type);
  }
  return sortBy(list, key, key !== "title");
}

// renderCards : 영화 배열 ⇒ 보드에 카드를 그림(반환값 없음)
function renderCards(list) {
  const board = document.getElementById("board");
  board.innerHTML = "";
  for (const m of list) {
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("data-type", m.type);
    card.setAttribute("data-title", m.title);
    if (m.rating >= 8) {
      card.classList.add("hot");
    }

    // 포스터(없으면 #1의 대체 표지)
    let poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">`;
    if (m.poster === null) {
      card.classList.add("no-poster");
      poster = `<div class="poster-fallback">${m.title[0]}</div>`;
    }

    // 순위 배지는 박스오피스 카드에만
    let rank = "";
    if (m.type === "boxoffice") {
      rank = `<span class="rank">${m.rank}</span>`;
    }

    // 박스오피스는 누적 관객, 내 영화는 개봉 연도
    let sub = `<p class="year">${m.year}</p>`;
    if (m.type === "boxoffice") {
      sub = `<p class="year">개봉 ${m.date}</p><p class="audience">누적 ${formatNumber(m.audience)}명</p>`;
    }

    let likeClass = "like";
    if (liked.includes(m.title)) {
      likeClass = "like liked";
    }

    card.innerHTML = `
      ${poster}
      ${rank}
      <span class="badge">${m.rating.toFixed(1)}</span>
      <button type="button" class="${likeClass}" aria-label="${m.title} 찜">♥</button>
      <div class="info">
        <h3>${m.title}</h3>
        ${sub}
      </div>`;
    board.appendChild(card);
  }

  document.getElementById("count").textContent = list.length + "편";
  document.getElementById("likeCount").textContent = liked.length;

  // 0건이면 빈 결과 문구
  if (list.length === 0) {
    board.classList.add("is-empty");
  } else {
    board.classList.remove("is-empty");
  }
}

// refresh : 없음 ⇒ 지금 조건(검색, 보기, 정렬)으로 보드를 다시 그림(반환값 없음)
function refresh() {
  renderCards(getView());
}

// toggleLike : 영화 제목 ⇒ 찜 배열에 넣거나 빼고 저장한 뒤 다시 그림(반환값 없음)
function toggleLike(title) {
  const i = liked.indexOf(title);
  if (i === -1) {
    liked.push(title);
  } else {
    liked.splice(i, 1);
  }
  saveLiked();
  refresh();
}

// openDetail : 영화 제목 ⇒ 상세 상자에 내용을 채우고 엶(반환값 없음, 못 찾으면 아무것도 안 함)
function openDetail(title) {
  const m = movies.find(m => m.title === title);
  if (!m) {
    return;
  }
  let poster = `<img class="detail-poster" src="${posterUrl(m.poster, "w500")}" alt="${m.title} 포스터">`;
  if (m.poster === null) {
    poster = `<div class="poster-fallback">${m.title[0]}</div>`;
  }
  document.getElementById("detailBody").innerHTML = `
    ${poster}
    <div>
      <h2>${m.title}</h2>
      <dl>
        <dt>개봉일</dt>
        <dd>${m.date}</dd>
        <dt>평점</dt>
        <dd>${m.rating.toFixed(1)}</dd>
        <dt>줄거리</dt>
        <dd>${m.overview}</dd>
      </dl>
    </div>`;
  dialog.showModal();
}

// 찜한 제목 배열을 브라우저에 저장하고 불러오기(교재에 없는 문법: localStorage, JSON)
const liked = JSON.parse(localStorage.getItem("liked") || "[]");
function saveLiked() {
  localStorage.setItem("liked", JSON.stringify(liked));
}

const dialog = document.getElementById("detail");

// ===== 이벤트(모두 여기에서 한 번씩) =====

document.getElementById("q").addEventListener("input", refresh);
document.getElementById("sort").addEventListener("change", refresh);
document.getElementById("typeFilter").addEventListener("change", refresh);

// 보드 클릭 하나로 모든 카드 처리(이벤트 위임): ♥이면 찜, 아니면 상세
document.getElementById("board").addEventListener("click", function (e) {
  const card = e.target.closest(".card");
  if (!card) {
    return;
  }
  const title = card.getAttribute("data-title");
  if (e.target.closest(".like")) {
    toggleLike(title);
    return;
  }
  openDetail(title);
});

document.getElementById("closeDetail").addEventListener("click", function () {
  dialog.close();
});

// 첫 그리기
refresh();
