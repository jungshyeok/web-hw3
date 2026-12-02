// data.js : 영화 10편 데이터(내 영화 5 + 박스오피스 5) / 정수혁(2651064) / 실습과제 #3
// 영화 한 편 = 객체 하나. 키 : title, year, date, rating, audience, poster, type, rank, overview (+ 내 영화는 id)
// 박스오피스 기준일 : 2026-10-26 (KOBIS)
const movies = [
  { id: 38, title: "이터널 선샤인", year: 2004, date: "2004-03-19", rating: 8.1, audience: 0,
    poster: "/bTxotFLkfgjo3mBFUy5U7Te7yXT.jpg", type: "mine", rank: null,
    overview: "헤어진 연인 클레멘타인의 기억을 지우기로 한 조엘이, 사라져 가는 추억 속에서 오히려 그녀를 붙잡고 싶어지는 이야기." },
  { id: 122906, title: "어바웃 타임", year: 2013, date: "2013-08-09", rating: 7.9, audience: 0,
    poster: "/cLfuuK1Y5FjX1xXDrrEa9ppnKuy.jpg", type: "mine", rank: null,
    overview: "시간을 되돌리는 능력을 물려받은 팀이 사랑과 가족을 지나며 평범한 하루의 소중함을 깨닫는 이야기." },
  { id: 37165, title: "트루먼 쇼", year: 1998, date: "1998-06-04", rating: 8.2, audience: 0,
    poster: "/67AE7HzTpWexy6wnlUhtxA8Ycny.jpg", type: "mine", rank: null,
    overview: "자신의 평생이 전 세계에 생중계되는 TV 쇼였다는 걸 눈치챈 트루먼이 진짜 세상으로 탈출을 시도하는 이야기." },
  { id: 640, title: "캐치 미 이프 유 캔", year: 2002, date: "2002-12-25", rating: 8.0, audience: 0,
    poster: "/qBQukgbIQp5idtOyWe9GWmegeSn.jpg", type: "mine", rank: null,
    overview: "조종사, 의사, 변호사로 위장하며 위조수표를 뿌린 10대 사기꾼 프랭크와 그를 끈질기게 쫓는 FBI 요원 칼의 추격전." },
  { id: 278, title: "쇼생크 탈출", year: 1994, date: "1994-09-23", rating: 8.7, audience: 0,
    poster: "/oAt6OtpwYCdJI76AVtVKW1eorYx.jpg", type: "mine", rank: null,
    overview: "아내 살해 누명을 쓰고 종신형을 받은 은행원 앤디가 쇼생크 교도소에서 끝까지 희망을 놓지 않고 자유를 되찾는 이야기." },

  { title: "극장판 치이카와: 인어 섬의 비밀", year: 2026, date: "2026-09-30", rating: 7.4, audience: 2268268,
    poster: "/5TMyytCI5Pfc9c1eNsljiCdiB05.jpg", type: "boxoffice", rank: 1,
    overview: "\"보수 100배\" 초대장에 이끌려 수상한 섬의 행사에 참가한 치이카와와 친구들이 섬에 숨겨진 비밀과 마주하는 이야기." },
  { title: "암살자(들)", year: 2026, date: "2026-09-23", rating: 7.2, audience: 3382063,
    poster: "/c55ijsOdntj6P25vDwHLdgsBpmV.jpg", type: "boxoffice", rank: 2,
    overview: "1974년 광복절 경축식 생중계 중 벌어진 영부인 저격 사건에 의문을 품은 형사와 기자들이 서둘러 덮인 진실을 쫓는 이야기." },
  { title: "실낙원", year: 2026, date: "2026-10-21", rating: 8.0, audience: 112192,
    poster: "/wkm9BQLok7U2KihcCspCa663Qse.jpg", type: "boxoffice", rank: 3,
    overview: "9년 전 실종된 아들이 낯선 모습으로 돌아오자, AI로 만든 어린 아들에 기대 살던 엄마 소영이 점점 드러나는 아들의 실체에 흔들리는 이야기." },
  { title: "타짜: 벨제붑의 노래", year: 2026, date: "2026-09-23", rating: 7.0, audience: 2006487,
    poster: "/ueigb5zra1tj6FTK9yhh2P33P9B.jpg", type: "boxoffice", rank: 4,
    overview: "절친의 배신으로 나락에 떨어진 장태영이 전설의 타짜에게 포커를 배워, 거액의 글로벌 도박판에서 친구 박태영과 다시 마주하는 이야기." },
  { title: "클레이페이스", year: 2026, date: "2026-10-21", rating: 7.4, audience: 84196,
    poster: "/LSGpoSAlitss0KOvVakkeUToZo.jpg", type: "boxoffice", rank: 5,
    overview: "범죄 조직에게 얼굴을 잃은 배우 맷이 나노 기술로 얼굴을 되찾지만 몸이 무너지는 변화를 겪으며 처절한 복수에 나서는 이야기." }
];