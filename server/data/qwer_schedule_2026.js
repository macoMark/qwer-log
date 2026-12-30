// 2026 QWER 일정 (출처: DC인사이드 QWER 마이너갤러리 월별 스케줄 이미지)
// 형식은 qwer_schedule.js(2025)와 동일. runtime은 타임테이블과 직캠 길이로 확인한 값(5분 단위), 못 찾은 것은 2025 같은 유형 기준 추정치.
// `note`가 있는 항목은 type/tags를 추정한 것이라 업로드 전에 확인 필요.

const R = (city, n) => ({ title: `1ST WORLD TOUR 'ROCKATION' in ${city}${n ? ` ${n}일차` : ''}` });
const R2 = (city, n) => ({ title: `2ND WORLD TOUR 'ROCKATION' in ${city}${n ? ` ${n}일차` : ''}` });
const OVER_CON = ['overseas', 'over_con', 'over_rockation'];

const events = [
    // ── 1월 ──
    { date: '2026-01-01', title: '2025 서울콘 WORLD K-POP FESTIVAL & COUNTDOWN', location: 'DDP 아트홀 1관 (서울)', lat: 37.567069, lng: 127.009899, type: 'festival', event_code: '2026-seoulcon', tags: ['festival'], runtime: 40, note: '무대가 1/1 02:25~03:05. 2025 데이터의 2025-wkf(12-31)와 같은 공연' },
    { date: '2026-01-03', ...R('Macau'), location: 'The Londoner Arena (마카오)', lat: 22.145812, lng: 113.565336, type: 'overseas', event_code: '2026-rockation-macau', tags: [...OVER_CON], runtime: 120 },
    { date: '2026-01-17', ...R('Kuala Lumpur'), location: 'Zepp Kuala Lumpur (쿠알라룸푸르)', lat: 3.139441, lng: 101.709128, type: 'overseas', event_code: '2026-rockation-kualalumpur', tags: [...OVER_CON], runtime: 120 },
    { date: '2026-01-23', title: 'SBS 라디오 배성재의 텐 (쵸단, 히나)', location: 'SBS 목동 사옥 (서울 양천)', lat: 37.528911, lng: 126.873831, type: 'broadcast', event_code: '2026-broad-baeten-1', tags: ['broadcast', 'chodan', 'hina', 'live_ok'], runtime: 60, note: '장소와 시간은 추정' },
    { date: '2026-01-30', title: '히나 생일 기념 카페 방문', type: 'anniversary', event_code: '2026-birthday-hina', tags: ['anniversary', 'hina'], runtime: 0 },
    { date: '2026-02-01', title: 'QWER 다!판다 플리마켓', type: 'self_planned', event_code: '2026-self-fleamarket', tags: ['self_planned', 'draw'], runtime: 20, note: '장소 비공개. 1인당 약 20분 입장' },

    // ── 2월 ──
    { date: '2026-02-08', ...R('Hong Kong'), location: 'AsiaWorld-Expo Runway 11 (홍콩)', lat: 22.321251, lng: 113.942968, type: 'overseas', event_code: '2026-rockation-hongkong', tags: [...OVER_CON], runtime: 120 },
    { date: '2026-02-11', title: '2026 D-Awards', location: '고려대학교 화정체육관 (서울)', lat: 37.592539, lng: 127.024901, type: 'awards', event_code: '2026-dawards', tags: ['awards', 'draw'], runtime: 10 },
    { date: '2026-02-14', ...R('Taipei', 1), location: '타이베이 국제회의센터 TICC (타이베이)', lat: 25.033583, lng: 121.56077, type: 'overseas', event_code: '2026-rockation-taipei-1', tags: [...OVER_CON, 'taipei'], runtime: 140 },
    { date: '2026-02-15', ...R('Taipei', 2), location: '타이베이 국제회의센터 TICC (타이베이)', lat: 25.033583, lng: 121.56077, type: 'overseas', event_code: '2026-rockation-taipei-2', tags: [...OVER_CON, 'taipei'], runtime: 135 },
    { date: '2026-02-19', ...R('Fukuoka'), location: 'Zepp Fukuoka (후쿠오카)', lat: 33.593393, lng: 130.363198, type: 'overseas', event_code: '2026-rockation-fukuoka', tags: [...OVER_CON, 'japan'], runtime: 120 },
    { date: '2026-02-20', ...R('Osaka'), location: 'Zepp Osaka Bayside (오사카)', lat: 34.662123, lng: 135.432257, type: 'overseas', event_code: '2026-rockation-osaka', tags: [...OVER_CON, 'japan'], runtime: 120 },
    { date: '2026-02-22', ...R('Tokyo'), location: 'Zepp DiverCity (도쿄)', lat: 35.624813, lng: 139.77441, type: 'overseas', event_code: '2026-rockation-tokyo', tags: [...OVER_CON, 'japan'], runtime: 120 },
    { date: '2026-02-26', title: "M Count Down '행복해져라' 사전녹화", location: 'CJ ENM 센터 (서울 상암)', lat: 37.578396, lng: 126.891522, type: 'broadcast', event_code: '2026-broad-mcount-1', tags: ['broadcast', 'draw', 'sanok'], runtime: 30 },
    { date: '2026-02-28', ...R('Singapore'), location: 'The Theatre at Mediacorp (싱가포르)', lat: 1.294933, lng: 103.793172, type: 'overseas', event_code: '2026-rockation-singapore', tags: [...OVER_CON], runtime: 120 },

    // ── 3월 ──
    { date: '2026-03-20', title: "1ST WORLD TOUR 'ROCKATION' ENCORE in Seoul 1일차", location: '티켓링크 라이브 아레나 (서울 올림픽공원)', lat: 37.519224, lng: 127.12747, type: 'concert', event_code: '2026-rockation-encore-1', tags: ['concert', 'rockation'], runtime: 150 },
    { date: '2026-03-21', title: "1ST WORLD TOUR 'ROCKATION' ENCORE in Seoul 2일차", location: '티켓링크 라이브 아레나 (서울 올림픽공원)', lat: 37.519224, lng: 127.12747, type: 'concert', event_code: '2026-rockation-encore-2', tags: ['concert', 'rockation'], runtime: 150 },
    { date: '2026-03-22', title: "1ST WORLD TOUR 'ROCKATION' ENCORE in Seoul 3일차", location: '티켓링크 라이브 아레나 (서울 올림픽공원)', lat: 37.519224, lng: 127.12747, type: 'concert', event_code: '2026-rockation-encore-3', tags: ['concert', 'rockation'], runtime: 150 },
    { date: '2026-03-29', title: '인천 개항장 페스타 1901 LIVE ROAD', location: '상상플랫폼 (인천 중구)', lat: 37.476492, lng: 126.61449, type: 'festival', event_code: '2026-incheon-1901', tags: ['festival'], runtime: 50 },

    // ── 4월 ──
    { date: '2026-04-03', title: '아주대 A-LOG 대학 축제', location: '아주대학교 (수원)', lat: 37.283002, lng: 127.045378, type: 'univ_festival', event_code: '2026-univ-ajou-1', tags: ['univ'], runtime: 40 },
    { date: '2026-04-05', title: '체리 블라썸 뮤직 페스티벌', location: '진해공설운동장 (창원 진해)', lat: 35.148718, lng: 128.654898, type: 'festival', event_code: '2026-cherryblossom', tags: ['festival'], runtime: 50 },
    { date: '2026-04-18', title: 'JJ 50th FEST 2026', location: '피아 아레나 MM (요코하마)', lat: 35.455818, lng: 139.628366, type: 'overseas', event_code: '2026-jj50', tags: ['overseas', 'over_fest'], runtime: 40 },
    { date: '2026-04-19', title: "THIS IS OUR CEREMONY 북서울 꿈의숲", location: '북서울꿈의숲 창포원 야외무대 (서울 강북)', lat: 37.618911, lng: 127.044077, type: 'self_planned', event_code: '2026-self-dreamforest', tags: ['self_planned'], runtime: 90 },
    { date: '2026-04-25', title: '서울 히어로 락 페스티벌', location: '문화비축기지 (서울 마포)', lat: 37.571033, lng: 126.894163, type: 'festival', event_code: '2026-herorock-1', tags: ['festival', 'rockfest'], runtime: 40 },
    { date: '2026-04-27', title: "'CEREMONY' Showcase", location: 'YES24 원더로크홀 (서울 신촌)', lat: 37.555474, lng: 126.936389, type: 'showcase', event_code: '2026-showcase-ceremony', tags: ['showcase', 'draw'], runtime: 90 },
    { date: '2026-04-29', title: 'MBC 쇼!챔피언 사전녹화', location: 'MBC 드림센터 (일산)', lat: 37.655544, lng: 126.770051, type: 'broadcast', event_code: '2026-broad-showchamp-1', tags: ['broadcast', 'draw', 'sanok'], runtime: 30 },
    { date: '2026-04-30', title: 'M Count Down', location: 'CJ ENM 센터 (서울 상암)', lat: 37.578396, lng: 126.891522, type: 'broadcast', event_code: '2026-broad-mcount-2', tags: ['broadcast', 'draw', 'sanok'], runtime: 30 },
    { date: '2026-04-30', title: 'SBS 라디오 배성재의 텐 (쵸단, 마젠타)', location: 'SBS 목동 사옥 (서울 양천)', lat: 37.528911, lng: 126.873831, type: 'broadcast', event_code: '2026-broad-baeten-2', tags: ['broadcast', 'chodan', 'magenta', 'live_ok'], runtime: 60, note: '장소와 시간은 추정' },
    { date: '2026-05-01', title: "QWER The 4th Mini Album 'CEREMONY' POP-UP STORE", location: '타임스퀘어 3층 팝업스퀘어 (서울 영등포)', lat: 37.517209, lng: 126.904037, type: 'popup', event_code: '2026-popup-ceremony', tags: ['popup'], runtime: 0, note: '운영은 5/1~5/7. 첫날 날짜로 저장. 정해진 시간 없음' },

    // ── 5월 ──
    { date: '2026-05-02', title: 'MBC 쇼!음악중심 사전녹화', location: 'MBC 상암 신사옥 공개홀 (서울 상암)', lat: 37.580569, lng: 126.892233, type: 'broadcast', event_code: '2026-broad-musiccore-1', tags: ['broadcast', 'draw', 'sanok'], runtime: 30 },
    { date: '2026-05-02', title: '쇼!음악중심 미니 팬미팅', location: 'MBC 글로벌미디어센터 (서울 상암)', lat: 37.580569, lng: 126.892233, type: 'broadcast', event_code: '2026-broad-musiccore-fm', tags: ['broadcast'], runtime: 40 },
    { date: '2026-05-02', title: '사운드웨이브 팬사인회', type: 'fansign', event_code: '2026-fansign-soundwave-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-03', title: '미니레코드 팬사인회', type: 'fansign', event_code: '2026-fansign-minirecord-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-05', title: '디어마이뮤즈 팬사인회', type: 'fansign', event_code: '2026-fansign-muse-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-06', title: 'SPOTIFY MUSIC FESTIVAL', location: '서강대학교 메리홀 대극장 (서울 마포)', lat: 37.552091, lng: 126.940988, type: 'festival', event_code: '2026-spotify', tags: ['festival', 'draw'], runtime: 40 },
    { date: '2026-05-07', title: '육군사관학교 위문열차', location: '육군사관학교 (서울)', lat: 37.62332, lng: 127.099425, type: 'broadcast', event_code: '2026-broad-wimun', tags: ['broadcast'], runtime: 30, note: 'KBS 위문열차 공개방송으로 보고 broadcast로 분류' },
    { date: '2026-05-09', title: '미니레코드 팬사인회', type: 'fansign', event_code: '2026-fansign-minirecord-2', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-09', title: '디어마이뮤즈 팬사인회', type: 'fansign', event_code: '2026-fansign-muse-2', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-10', title: '후즈팬스토어 팬사인회', type: 'fansign', event_code: '2026-fansign-whosfan-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-11', title: '와일드리프트x노티드 팝업스토어 (히나, 시연)', location: '노티드 잠실롯데월드몰 (서울)', lat: 37.513742, lng: 127.104247, type: 'individual', event_code: '2026-popup-wildrift', tags: ['popup', 'hina', 'siyeon'], runtime: 40 },
    { date: '2026-05-12', title: '상지대 SPARKLE 대학 축제', location: '상지대학교 (원주)', lat: 37.369875, lng: 127.929059, type: 'univ_festival', event_code: '2026-univ-sangji-1', tags: ['univ'], runtime: 45 },
    { date: '2026-05-14', title: '포스코 K-노사문화 콘서트', location: '포항종합운동장 (포항)', lat: 36.008568, lng: 129.363837, type: 'sponsor', event_code: '2026-posco', tags: ['sponsor'], runtime: 30 },
    { date: '2026-05-15', title: '성균관대 문행대동제 대학 축제', location: '성균관대학교 인문사회과학캠퍼스 (서울)', lat: 37.587046, lng: 126.990626, type: 'univ_festival', event_code: '2026-univ-skku-1', tags: ['univ'], runtime: 35 },
    { date: '2026-05-16', title: '시연 생일 기념 카페 방문', type: 'anniversary', event_code: '2026-birthday-siyeon', tags: ['anniversary', 'siyeon'], runtime: 0 },
    { date: '2026-05-16', title: '위버스 팬사인회', type: 'fansign', event_code: '2026-fansign-weverse-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-16', title: 'YOUTHWAVE THE BAND NIGHT', location: '광운대학교 (서울)', lat: 37.622157, lng: 127.056477, type: 'festival', event_code: '2026-youthwave', tags: ['festival'], runtime: 60 },
    { date: '2026-05-17', title: '비트로드 팬사인회', type: 'fansign', event_code: '2026-fansign-beat-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-17', title: "연세대 '연세여 사랑한다' 대학 축제", location: '연세대학교 노천극장 (서울)', lat: 37.565571, lng: 126.939574, type: 'univ_festival', event_code: '2026-univ-yonsei-1', tags: ['univ'], runtime: 30 },
    { date: '2026-05-18', title: '한밭대 METEOR 대학 축제', location: '한밭대학교 (대전)', lat: 36.351753, lng: 127.298051, type: 'univ_festival', event_code: '2026-univ-hanbat-1', tags: ['univ'], runtime: 40 },
    { date: '2026-05-19', title: '홍익대 세종캠퍼스 잔상 대학 축제', location: '홍익대학교 세종캠퍼스 (세종)', lat: 36.621473, lng: 127.285144, type: 'univ_festival', event_code: '2026-univ-hongik-1', tags: ['univ'], runtime: 40 },
    { date: '2026-05-20', title: 'ENA K-POP UP 사전녹화', location: '빛마루 방송지원센터 (고양)', lat: 37.661325, lng: 126.754056, type: 'broadcast', event_code: '2026-broad-kpopup-1', tags: ['broadcast', 'draw', 'sanok'], runtime: 30 },
    { date: '2026-05-21', title: '대구가톨릭대 DAYDREAM 대학 축제', location: '대구가톨릭대학교 (경산)', lat: 35.911152, lng: 128.807728, type: 'univ_festival', event_code: '2026-univ-dcu-1', tags: ['univ'], runtime: 40 },
    { date: '2026-05-21', title: '경성대 LIBESTA 대학 축제', location: '경성대학교 (부산)', lat: 35.140661, lng: 129.098052, type: 'univ_festival', event_code: '2026-univ-kyungsung-1', tags: ['univ'], runtime: 40 },
    { date: '2026-05-22', title: '비트로드 팬사인회', type: 'fansign', event_code: '2026-fansign-beat-2', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-23', title: 'PEAK FESTIVAL 난지한강공원', location: '난지한강공원 (서울)', lat: 37.566446, lng: 126.876861, type: 'festival', event_code: '2026-peak', tags: ['festival', 'rockfest'], runtime: 40 },
    { date: '2026-05-23', title: '후즈팬스토어 팬사인회', type: 'fansign', event_code: '2026-fansign-whosfan-2', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-24', title: '슈퍼레이스 파크뮤직 페스티벌', location: '코리아 인터내셔널 서킷 (영암)', lat: 34.735234, lng: 126.414634, type: 'festival', event_code: '2026-superrace', tags: ['festival'], runtime: 45 },
    { date: '2026-05-25', title: '미니레코드 팬사인회', type: 'fansign', event_code: '2026-fansign-minirecord-3', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-05-26', title: 'Sound of Trip 제주 버스킹', location: '그랜드 조선 제주 (서귀포)', lat: 33.250366, lng: 126.40992, type: 'self_planned', event_code: '2026-self-jeju', tags: ['self_planned'], runtime: 45 },
    { date: '2026-05-29', title: 'Fansigning Event in Taipei', type: 'overseas', event_code: '2026-fansign-taipei-1', tags: ['fansign', 'overseas', 'taipei', 'over_fansign', 'draw'], runtime: 30 },
    { date: '2026-05-30', title: 'Fubon G! POP Music Festival in Taipei', location: 'Taipei Dome (타이베이)', lat: 25.042405, lng: 121.559581, type: 'overseas', event_code: '2026-taipei-fubon', tags: ['overseas', 'over_fest', 'taipei'], runtime: 65 },
    { date: '2026-05-31', title: '사운드웨이브 팬사인회', type: 'fansign', event_code: '2026-fansign-soundwave-2', tags: ['fansign', 'draw'], runtime: 30 },

    // ── 6월 ──
    { date: '2026-06-02', title: '마젠타 생일 기념 카페 방문', type: 'anniversary', event_code: '2026-birthday-magenta', tags: ['anniversary', 'magenta'], runtime: 0 },
    { date: '2026-06-02', title: '동아방송예술대 ARTERRA 대학 축제', location: '동아방송예술대학교 (안성)', lat: 37.059131, lng: 127.357835, type: 'univ_festival', event_code: '2026-univ-dima-1', tags: ['univ'], runtime: 45 },
    { date: '2026-06-05', title: '디어마이뮤즈 팬사인회', type: 'fansign', event_code: '2026-fansign-muse-3', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-06-06', title: '케이팝스토어 팬사인회', type: 'fansign', event_code: '2026-fansign-kpop-1', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-06-06', title: 'Weverse Con Festival', location: '올림픽공원 KSPO DOME, 88잔디마당 (서울)', lat: 37.519224, lng: 127.12747, type: 'festival', event_code: '2026-festival-weverse', tags: ['festival'], runtime: 25 },
    { date: '2026-06-07', title: '비트로드 팬사인회', type: 'fansign', event_code: '2026-fansign-beat-3', tags: ['fansign', 'draw'], runtime: 30 },
    { date: '2026-06-13', title: 'KKBOX 21st Music Awards', location: '타이베이 아레나 (타이베이)', lat: 25.050698, lng: 121.550122, type: 'overseas', event_code: '2026-kkbox', tags: ['awards', 'overseas', 'taipei'], runtime: 10, note: '타이베이 개최로 가정' },
    { date: '2026-06-14', title: '디어마이뮤즈 팬사인회', type: 'fansign', event_code: '2026-fansign-muse-4', tags: ['fansign', 'draw'], runtime: 30 },

    // ── 7월 ──
    { date: '2026-07-25', title: 'ACON 2026 in Taipei', location: 'NTSU Arena 린커우체육관 (타오위안)', lat: 25.035948, lng: 121.384691, type: 'overseas', event_code: '2026-acon', tags: ['overseas', 'over_fest', 'taipei'], runtime: 20 },
    { date: '2026-07-31', title: '2026 펜타포트 락페스티벌', location: '송도달빛축제공원 (인천)', lat: 37.406805, lng: 126.626106, type: 'festival', event_code: '2026-penta', tags: ['festival', 'rockfest'], runtime: 40 },

    // ── 8월 ──
    { date: '2026-08-08', title: '2026 JINJU M2 FESTIVAL', location: '남강 둔치 (진주)', lat: 35.188817, lng: 128.077604, type: 'festival', event_code: '2026-jinju-m2', tags: ['festival'], runtime: 35 },
    { date: '2026-08-14', title: '2026 JUMF', location: '전주대학교 인조잔디구장 (전주)', lat: 35.812765, lng: 127.089518, type: 'festival', event_code: '2026-jumf', tags: ['festival'], runtime: 40 },
    { date: '2026-08-16', title: '쵸단 KT WATER FESTIVAL 시구', location: '수원 KT위즈파크 (수원)', lat: 37.299821, lng: 127.008985, type: 'individual', event_code: '2026-sigu-chodan', tags: ['chodan'], runtime: 10 },
    { date: '2026-08-17', title: 'TFT WILD FANFEST in 더현대 서울', location: '더현대 서울 사운즈 포레스트 (여의도)', lat: 37.525964, lng: 126.928418, type: 'sponsor', event_code: '2026-tft-fanfest', tags: ['sponsor'], runtime: 55 },
    { date: '2026-08-21', title: '부산 국제코미디페스티벌 축하공연', location: '벡스코 오디토리움 (부산)', lat: 35.171571, lng: 129.136097, type: 'festival', event_code: '2026-busan-comedy', tags: ['festival'], runtime: 20 },
    { date: '2026-08-22', title: 'CASS COOL FESTIVAL', location: '서울랜드 (과천)', lat: 37.434091, lng: 127.020263, type: 'festival', event_code: '2026-cass', tags: ['festival'], runtime: 40 },
    { date: '2026-08-27', title: 'K World Dream Awards', location: '킨텍스 제2전시장 (고양)', lat: 37.664738, lng: 126.74187, type: 'awards', event_code: '2026-kworld', tags: ['awards', 'draw'], runtime: 10 },
    { date: '2026-08-28', title: 'NEWSIS K-EXPO AWARDS', location: '롯데호텔 서울 (서울 중구)', lat: 37.565228, lng: 126.980628, type: 'awards', event_code: '2026-newsis', tags: ['awards', 'live_ok'], runtime: 10 },
    { date: '2026-08-31', title: 'ASML KOREA MUSIC FESTIVAL 2026 1일차', location: '수원컨벤션센터 (수원)', lat: 37.285664, lng: 127.059443, type: 'sponsor', event_code: '2026-asml-1', tags: ['sponsor'], runtime: 40, note: '비공개 사내 행사. 시간은 셋리스트 곡 수로 추정' },
    { date: '2026-09-01', title: 'ASML KOREA MUSIC FESTIVAL 2026 2일차', location: '수원컨벤션센터 (수원)', lat: 37.285664, lng: 127.059443, type: 'sponsor', event_code: '2026-asml-2', tags: ['sponsor'], runtime: 40, note: '비공개 사내 행사. 시간은 셋리스트 곡 수로 추정' },
    { date: '2026-09-07', title: 'CHOOSE YOUR QWER LISTENING POP-UP', location: '더현대 서울 하이츠 익스체인지 (여의도)', lat: 37.525964, lng: 126.928418, type: 'popup', event_code: '2026-popup-listening', tags: ['popup'], runtime: 0, note: '운영은 9/7~9/13. 멤버들이 온 첫날 날짜로 저장. 정해진 시간 없음' },

    // ── 9월 ──
    { date: '2026-09-12', ...R2('Seoul', 1), location: '고려대학교 화정체육관 (서울)', lat: 37.592539, lng: 127.024901, type: 'concert', event_code: '2026-rockation2-seoul-1', tags: ['concert', 'rockation'], runtime: 150 },
    { date: '2026-09-13', ...R2('Seoul', 2), location: '고려대학교 화정체육관 (서울)', lat: 37.592539, lng: 127.024901, type: 'concert', event_code: '2026-rockation2-seoul-2', tags: ['concert', 'rockation'], runtime: 150 },
    { date: '2026-09-19', title: '우리금융 우리 모모콘', location: '서울랜드 피크닉광장 (과천)', lat: 37.434091, lng: 127.020263, type: 'sponsor', event_code: '2026-woori', tags: ['sponsor'], runtime: 50 },
    { date: '2026-09-26', title: '여수 세계섬박람회 K-POP 콘서트', location: '여수세계섬박람회 주행사장 (여수)', lat: 34.63768, lng: 127.76201, type: 'festival', event_code: '2026-yeosu', tags: ['festival'], runtime: 35 },
    { date: '2026-10-02', title: 'YOUTUBE SPECIAL LIVE 소년만화 무한열차', type: 'self_planned', event_code: '2026-self-train', tags: ['self_planned', 'live_ok'], runtime: 110, note: '온라인 라이브 (112분)라 장소 없음' },
    { date: '2026-10-08', title: 'KKBOX x QWER 팬미팅 (대만)', type: 'overseas', event_code: '2026-kkbox-fanmeeting', tags: ['overseas', 'taipei'], runtime: 60, note: '장소 비공개. 시간은 추정' },

    // ── 10월 ──
    { date: '2026-10-10', ...R2('Taipei', 1), location: 'NTSU Arena 린커우체육관 (타오위안)', lat: 25.035948, lng: 121.384691, type: 'overseas', event_code: '2026-rockation2-taipei-1', tags: [...OVER_CON, 'taipei'], runtime: 155 },
    { date: '2026-10-11', ...R2('Taipei', 2), location: 'NTSU Arena 린커우체육관 (타오위안)', lat: 25.035948, lng: 121.384691, type: 'overseas', event_code: '2026-rockation2-taipei-2', tags: [...OVER_CON, 'taipei'], runtime: 160 },
    { date: '2026-10-13', ...R2('Fukuoka'), location: 'UNITEDLAB (후쿠오카)', lat: 33.590322, lng: 130.399839, type: 'overseas', event_code: '2026-rockation2-fukuoka', tags: [...OVER_CON, 'japan'], runtime: 120 },
    { date: '2026-10-15', ...R2('Osaka'), location: 'GORILLA HALL OSAKA (오사카)', lat: 34.662123, lng: 135.432257, type: 'overseas', event_code: '2026-rockation2-osaka', tags: [...OVER_CON, 'japan'], runtime: 120 },
    { date: '2026-10-15', title: "QWER 3RD ANNIVERSARY POP-UP STORE 'THE STARSIGN'", location: '타임스퀘어 뉴웨이브 (서울 영등포)', lat: 37.517209, lng: 126.904037, type: 'popup', event_code: '2026-popup-starsign', tags: ['popup'], runtime: 0, note: '운영은 10/15~10/21. 첫날 날짜로 저장. 정해진 시간 없음' },
    { date: '2026-10-17', ...R2('Tokyo'), location: 'Spotify O-EAST (도쿄)', lat: 35.658647, lng: 139.695517, type: 'overseas', event_code: '2026-rockation2-tokyo', tags: [...OVER_CON, 'japan'], runtime: 105 },
    { date: '2026-10-18', title: 'QWER 데뷔 3주년 기념 카페 방문', type: 'anniversary', event_code: '2026-3rdanniversary', tags: ['anniversary'], runtime: 0 },
    { date: '2026-10-24', title: 'K-LIVE FESTIVAL BAND:AGE', location: '주베트남 한국대사관 인근 야외무대 (하노이)', lat: 21.066875, lng: 105.796872, type: 'overseas', event_code: '2026-bandage', tags: ['overseas', 'over_fest'], runtime: 50 },

    // ── 11월 ──
    { date: '2026-11-01', title: '쵸단 생일 기념 카페 방문', type: 'anniversary', event_code: '2026-birthday-chodan', tags: ['anniversary', 'chodan'], runtime: 0 },
    { date: '2026-11-02', title: 'MBC 라디오 오늘 아침 윤상입니다 초대석', location: 'MBC 상암 신사옥 (서울 상암)', lat: 37.580569, lng: 126.892233, type: 'broadcast', event_code: '2026-broad-yoonsang', tags: ['broadcast', 'live_ok'], runtime: 60, note: '장소와 시간은 추정' },
    { date: '2026-11-07', ...R2('Kuala Lumpur'), location: 'Mega Star Arena (쿠알라룸푸르)', lat: 3.144409, lng: 101.711329, type: 'overseas', event_code: '2026-rockation2-kualalumpur', tags: [...OVER_CON], runtime: 120 },
    { date: '2026-11-14', ...R2('Bangkok'), location: 'MCC Hall 더몰 응암웡완 (방콕)', lat: 13.856436, lng: 100.541905, type: 'overseas', event_code: '2026-rockation2-bangkok', tags: [...OVER_CON], runtime: 135 },
    { date: '2026-11-18', title: '이마트24 QWER at 디저트랩', location: '이마트24 디저트랩 서울숲점 (서울)', lat: 37.543592, lng: 127.04474, type: 'sponsor', event_code: '2026-emart24', tags: ['sponsor', 'draw'], runtime: 30 },
    { date: '2026-11-20', title: '크랙 x GSTAR QWER 미니콘서트', location: '벡스코 제2전시장 (부산)', lat: 35.171571, lng: 129.136097, type: 'sponsor', event_code: '2026-gstar-crack', tags: ['sponsor', 'draw'], runtime: 45 },
    { date: '2026-11-21', title: 'TFT x GSTAR QWER TFT PLAY', location: '벡스코 구글플레이 부스 (부산)', lat: 35.171571, lng: 129.136097, type: 'sponsor', event_code: '2026-gstar-tft', tags: ['sponsor'], runtime: 55 },
    { date: '2026-11-22', title: 'WONDER LIVET 2026', location: '킨텍스 제2전시장 (고양)', lat: 37.664738, lng: 126.74187, type: 'festival', event_code: '2026-wonderlivet', tags: ['festival'], runtime: 40 },

    // ── 12월 ──
    { date: '2026-12-06', title: 'Asia Artist Awards 2026', location: '가오슝 국립경기장 (가오슝)', lat: 22.702853, lng: 120.293633, type: 'overseas', event_code: '2026-aaa', tags: ['awards', 'overseas'], runtime: 10 },
    { date: '2026-12-12', title: 'Riot Games TFT Vegas Open & 4v4', location: 'Las Vegas Convention Center (라스베이거스)', lat: 36.13102, lng: -115.15018, type: 'overseas', event_code: '2026-tft-vegas', tags: ['overseas'], runtime: 30, note: '라스베이거스 개최로 보고 해외로 분류' },
    { date: '2026-12-14', title: 'Riot Games Convergence Fest', location: 'Las Vegas Convention Center (라스베이거스)', lat: 36.13102, lng: -115.15018, type: 'overseas', event_code: '2026-riot-convergence', tags: ['overseas'], runtime: 40 },
    { date: '2026-12-19', title: '마젠타 스테레오포닉 사운드 오프라인 행사', location: '스테레오포닉사운드 약수점 (서울 중구 동호로 218)', lat: 37.554791, lng: 127.010613, type: 'individual', event_code: '2026-magenta-stereophonic', tags: ['magenta'], runtime: 40 },
    { date: '2026-12-20', title: 'HERO ROCK FESTIVAL 2026', location: '송도컨벤시아 (인천)', lat: 37.388356, lng: 126.648628, type: 'festival', event_code: '2026-herorock-2', tags: ['festival', 'rockfest'], runtime: 40 },
    { date: '2026-12-22', title: 'GS칼텍스 장충체육관 시구 & 공연', location: '장충체육관 (서울)', lat: 37.559047, lng: 127.005802, type: 'sponsor', event_code: '2026-gscaltex', tags: ['sponsor'], runtime: 40, note: '단체 시구+공연이라 행사로 분류' },
    { date: '2026-12-27', title: 'K-WONDER CONCERT BAND STAGE', location: 'NTSU Arena 린커우체육관 (타오위안)', lat: 25.035948, lng: 121.384691, type: 'overseas', event_code: '2026-kwonder', tags: ['overseas', 'over_fest', 'taipei'], runtime: 45 },
    { date: '2026-12-29', title: 'SBS 라디오 두시탈출 컬투쇼 LIVE', location: 'SBS 목동 사옥 (서울 양천)', lat: 37.528911, lng: 126.873831, type: 'broadcast', event_code: '2026-broad-cultwo', tags: ['broadcast', 'draw', 'live_ok'], runtime: 60, note: '방청객이 있는 라디오 공개방송이라 방송으로 분류. 장소와 시간은 추정' },
    { date: '2026-12-31', title: 'Billboard Korea Night 2026', location: 'DDP 아트홀 1관 (서울)', lat: 37.567069, lng: 127.009899, type: 'festival', event_code: '2026-billboard-night', tags: ['festival'], runtime: 30 },
];

// 캘린더에는 있지만 넣지 않기로 한 항목 (2026-12-29 결정, events에 포함 안 됨)
const pending = [
    { date: '2026-09-21', title: '소년만화 피카레스크 RELEASE', reason: '제외. 음원 발매일' },
    { date: '2027-01-01', title: '서울라이트 광화문 신년 카운트다운', reason: '제외. 무대가 2027-01-01 00:06~00:28' },
];

module.exports = events;
module.exports.pending = pending;
