(() => {
 const RAW = window.CINEPICK_DATA.RAW;
 /* Local JSON catalog: 150 movies */
 const foodSuggestion = (title, genre='') => {
   const pools={
     '로맨스':['딸기 케이크와 밀크티','마카롱과 로제 와인','초콜릿 퐁뒤','티라미수와 카푸치노','딸기 크림 와플','꿀 바른 크로플'],
     '애니메이션':['초코 쿠키와 과일 주스','핫초코와 마시멜로','컵라면과 삼각김밥','치킨 너겟과 콜라','소다 아이스크림','떡볶이와 순대'],
     '액션':['치킨 윙과 감자튀김','불고기 버거와 콜라','매운 닭발과 맥주','핫도그와 탄산','양념치킨과 치킨무','나초와 살사 소스'],
     '공포':['매콤한 나초와 탄산','불닭볶음면과 우유','오징어 땅콩과 사이다','편의점 도시락 한 상','오이 피클과 크래커','얼음 동동 콜라와 팝콘'],
     '스릴러':['프레첼과 아이스티','아몬드와 위스키 한 잔','에스프레소와 다크 초콜릿','육포와 맥주','치즈 크래커와 탄산수','바삭한 감자칩과 콜라'],
     '드라마':['치즈 플레이트와 따뜻한 차','따끈한 우동 한 그릇','수제 쿠키와 라떼','김밥과 어묵 국물','크림 파스타와 화이트 와인','군고구마와 보리차'],
     '코미디':['핫도그와 레모네이드','피자와 맥주','치킨과 콜라','컵 팝콘과 스프라이트','나초 치즈와 에이드','떡꼬치와 콜라'],
     'SF':['카라멜 팝콘과 콜라','쿠키 앤 크림 아이스크림','에너지 드링크와 젤리','치킨 텐더와 콜라','포테이토칩과 사이다','컵누들과 탄산수'],
     '음악':['피자와 탄산','나쵸와 하이볼','바나나 우유와 소시지빵','수제 맥주와 감자튀김','츄러스와 아이스 아메리카노','콘치즈와 탄산'],
     '판타지':['마카롱과 라떼','허브티와 스콘','꿀 호떡과 유자차','블루베리 파이와 홍차','젤리와 과일 에이드','고구마 라떼와 쿠키'],
     '모험':['샌드위치와 오렌지 주스','트레일 믹스와 탄산수','소시지 핫도그와 콜라','육포와 견과류','컵라면과 삼각김밥','과일 꼬치와 레모네이드'],
     '범죄':['치킨과 맥주','순대국밥 한 그릇','땅콩과 하이볼','골뱅이무침과 소면','군만두와 사이다','바삭한 감자튀김과 흑맥주'],
     '미스터리':['따뜻한 홍차와 스콘','견과류와 레드 와인','호두과자와 녹차','치즈와 크래커','약과와 보리차','에스프레소와 비스킷'],
     '가족':['팝콘과 사과 주스','치즈 피자 한 판','달걀말이 도시락','핫케이크와 우유','치킨 너겟과 감자튀김','과일 샐러드와 요거트'],
     '다큐멘터리':['따뜻한 보리차와 견과류','샌드위치와 아메리카노','귤과 호두','현미 주먹밥과 녹차','통밀 쿠키와 우유','샐러드 랩과 탄산수'],
     '역사':['약과와 대추차','전통 한과와 녹차','수정과와 곶감','부침개와 막걸리','떡과 식혜','군밤과 쌍화차'],
     '전쟁':['소고기 육포와 위스키','컵라면과 소시지','통조림 햄 구이와 맥주','군고구마와 보리차','샌드위치와 블랙커피','초콜릿 바와 따뜻한 차'],
     '서부':['바비큐 립과 맥주','콘브레드와 블랙커피','소고기 육포와 위스키','핫도그와 루트비어','구운 옥수수와 콜라','칠리 콘 카르네'],
     'TV 영화':['배달 피자와 콜라','컵라면과 김밥','치킨과 맥주','과자 한 봉지와 탄산','토스트와 우유','팝콘과 아이스티']
   };
   const fallback=['버터 팝콘과 탄산','피자와 콜라','초코 브라우니와 우유','감자튀김과 레모네이드','치즈볼과 아이스티','과일 컵과 요거트','떡볶이와 튀김','호두과자와 따뜻한 차','초밥 도시락과 녹차','치킨 샌드위치와 에이드'];
   let n=0; for(const c of String(title||'')) n=(n*31+c.charCodeAt(0))>>>0;
   const g=String(genre||'');
   const key=Object.keys(pools).find(k=>g.includes(k));
   const list=key?pools[key]:fallback;
   return list[n%list.length];
 };
 const movies = RAW.map(m => ({...m, id:'mov_' + String(m.id).padStart(3,'0'), food:(()=>{const f=String(m.food||'').trim();return (!f||f==='팝콘과 음료')?foodSuggestion(m.title,m.genre):f;})(), poster:'', source:'J'}));
 const localMovies = [...movies];
 const sourceBadge = m => `<span class="source-flag ${m.source==='A'?'api':'json'}" title="${m.source==='A'?'TMDB API':'로컬 JSON'}">${m.source==='A'?'A':'J'}</span>`;
 /* ===== 아이콘 (SVG · 글꼴/이모지 없이도 항상 보입니다) ===== */
 const svg = (p, cls) => `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const ICON = {
 arrowR: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 arrowL: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
 arrowUR: svg('<path d="M7 17L17 7M8 7h9v9"/>'),
 chevR: svg('<path d="M9 6l6 6-6 6"/>'),
 chevL: svg('<path d="M15 6l-6 6 6 6"/>'),
 refresh: svg('<path d="M20 7v5h-5"/><path d="M19 12a7.5 7.5 0 1 1-2.1-5.2L20 12"/>'),
 refreshTrail: svg('<path d="M20 7v5h-5"/><path d="M19 12a7.5 7.5 0 1 1-2.1-5.2L20 12"/>','trail'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  star: svg('<path d="M12 3.8l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z"/>', 'starsvg'),
  starOn: svg('<path d="M12 3.8l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z"/>', 'starsvg f'),
  film: svg('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4"/>'),
  ticket: svg('<path d="M3.5 7h17v3.2a1.8 1.8 0 0 0 0 3.6V17h-17v-3.2a1.8 1.8 0 0 0 0-3.6z"/><path d="M14.5 8v8" stroke-dasharray="1.6 2"/>'),
  bookmark: svg('<path transform="translate(0 -1.3)" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'),
   heartOn: svg('<path transform="translate(0 -1.3)" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" fill="currentColor"/>'),
   pencil: svg('<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>'),
   eraser: svg('<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>'),
   chat: svg('<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.8-3A7.5 7.5 0 1 1 20 11.5Z"/>'),
   chevron: svg('<path d="M6 9l6 6 6-6"/>'),
   back: svg('<path d="M15 6l-6 6 6 6"/>'),
   utensils: svg('<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 3c-2 1.5-3 4-3 7h3v11"/>'),
  bookmarkOn: svg('<path transform="translate(0 -1.3)" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" fill="currentColor"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  ext: svg('<path d="M9 6H6v12h12v-3"/><path d="M12 12l7-7M14 5h5v5"/>'),
  save: svg('<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'),
  user: svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.6 3.7-5.5 7-5.5s6.2 1.9 7 5.5"/>'),
  bolt: svg('<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>'),
  cloud: svg('<path d="M7.5 18.5a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17.6 9.4a4.55 4.55 0 0 1-.6 9.1z"/>'),
  moon: svg('<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>'),
  heart: svg('<path transform="translate(0 -1.3)" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'),
  umbrella: svg('<path d="M3.5 12a8.5 8.5 0 0 1 17 0z"/><path d="M12 12v6a2 2 0 0 1-4 0"/>'),
  sparkle: svg('<path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8z"/>')
 };

 
 async function searchMovieAPI(query){
   const q=String(query||'').trim();
   if(!q) return [];
   const genreMap={28:'액션',12:'모험',16:'애니메이션',35:'코미디',80:'범죄',99:'다큐멘터리',18:'드라마',10751:'가족',14:'판타지',36:'역사',27:'공포',10402:'음악',9648:'미스터리',10749:'로맨스',878:'SF',10770:'TV 영화',53:'스릴러',10752:'전쟁',37:'서부'};
   // TMDB의 한국어·영어 응답을 함께 조회하고 첫 두 페이지까지 합칩니다.
   // 언어별 제목 차이로 검색 누락이 생기는 경우를 줄이기 위한 처리입니다.
   const requests=[];
   for(const language of ['ko-KR','en-US']){
     for(const page of [1,2]){
       const url=new URL('https://api.themoviedb.org/3/search/movie');
       url.searchParams.set('api_key',TMDB_API_KEY);
       url.searchParams.set('query',q);
       url.searchParams.set('language',language);
       url.searchParams.set('include_adult','false');
       url.searchParams.set('page',String(page));
       requests.push(fetch(url.toString()).then(async res=>{
         if(!res.ok) throw new Error('TMDB '+res.status);
         return res.json();
       }));
     }
   }
   const settled=await Promise.allSettled(requests);
   const successful=settled.filter(x=>x.status==='fulfilled');
   if(!successful.length) throw new Error('TMDB search failed');
   const byId=new Map();
   successful.forEach(result=>{
     (result.value.results||[]).forEach(r=>{
       if(!r||!r.id||(!r.title&&!r.original_title))return;
       const prev=byId.get(r.id);
       // 한국어 응답을 우선하되, 한국어 데이터가 비어 있으면 영어 응답으로 보완합니다.
       if(!prev) byId.set(r.id,r);
       else byId.set(r.id,{
         ...prev,
         title:prev.title||r.title||r.original_title,
         original_title:prev.original_title||r.original_title||r.title,
         overview:prev.overview||r.overview,
         poster_path:prev.poster_path||r.poster_path,
         release_date:prev.release_date||r.release_date,
         genre_ids:(prev.genre_ids&&prev.genre_ids.length?prev.genre_ids:r.genre_ids)||[]
       });
     });
   });
   return [...byId.values()].map(r=>{
     const title=r.title||r.original_title, year=Number((r.release_date||'').slice(0,4))||'';
     const genres=(r.genre_ids||[]).map(id=>genreMap[id]).filter(Boolean);
     return {id:'api_'+r.id,title,en:(r.original_title||title).toUpperCase(),year,runtime:null,genre:genres.join(' · ')||'영화',moods:['심심한','센치한'],food:foodSuggestion(title,genres),tone:'새로운 영화를 발견하는 밤',overview:r.overview||'줄거리 정보가 없습니다.',poster:r.poster_path?TMDB_IMAGE+r.poster_path:'',source:'A',tmdbId:r.id,rating:r.vote_average>0?Number((r.vote_average/2).toFixed(1)):0};
   });
 }

 let apiMovies=[];
 let apiFailed=false;
 const apiCatalogPromises=new Map();
 async function loadApiCatalog(yearArg=null){
   const yearKey=yearArg?String(yearArg):'all';
   if(apiCatalogPromises.has(yearKey)) return apiCatalogPromises.get(yearKey);
   const task=(async()=>{
     const genreMap={28:'액션',12:'모험',16:'애니메이션',35:'코미디',80:'범죄',99:'다큐멘터리',18:'드라마',10751:'가족',14:'판타지',36:'역사',27:'공포',10402:'음악',9648:'미스터리',10749:'로맨스',878:'SF',10770:'TV 영화',53:'스릴러',10752:'전쟁',37:'서부'};
     const cacheKey=yearArg?`cinepick_tmdb_catalog_decade_${yearKey}_v1`:'cinepick_tmdb_catalog_200_v6';
     const toMovie=r=>{
       const title=r.title||r.original_title||'제목 정보 없음';
       const genreList=(r.genre_ids||[]).map(id=>genreMap[id]).filter(Boolean);
       const genreText=genreList.join(' ');
       return {id:'api_'+r.id,title,en:(r.original_title||title).toUpperCase(),year:Number((r.release_date||'').slice(0,4))||'',runtime:Number(r.runtime)||null,genre:genreList.join(' · ')||'영화',moods:['심심한','센치한'],food:foodSuggestion(title,genreText),tone:'새로운 영화를 발견하는 밤',overview:r.overview||'줄거리 정보가 없습니다.',poster:r.poster_path?(String(r.poster_path).startsWith('http')?r.poster_path:TMDB_IMAGE+r.poster_path):'',source:'A',tmdbId:r.id};
     };
     const publish=()=>{
       apiMovies.forEach(m=>{if(!movies.some(x=>x.id===m.id))movies.push(m);});
       const status=document.getElementById('datasetStatus');
       if(status)status.textContent=`총 ${localMovies.length+apiMovies.length}편 · J ${localMovies.length} / A ${apiMovies.length}`;
       if(state.activeTab==='browse')updateBrowse();
     };
     try{
       let cached=[];
       try{cached=cineRead(cacheKey,[]);}catch(_){}
       if(Array.isArray(cached)&&cached.length>0&&cached.every(m=>m&&m.id&&m.tmdbId&&m.source==='A')){
         const ids=new Set(apiMovies.map(m=>m.tmdbId));
         cached.forEach(m=>{if(!ids.has(m.tmdbId)){ids.add(m.tmdbId);apiMovies.push(m);}});
         publish();
       }
       const requests=await Promise.allSettled(Array.from({length:10},(_,i)=>{
         const u=new URL('https://api.themoviedb.org/3/discover/movie');
         u.searchParams.set('api_key',TMDB_API_KEY);u.searchParams.set('language','ko-KR');
         u.searchParams.set('sort_by','popularity.desc');u.searchParams.set('include_adult','false');if(yearArg){u.searchParams.set('primary_release_date.gte',`${yearArg}-01-01`);u.searchParams.set('primary_release_date.lte',`${Number(yearArg)+9}-12-31`);}u.searchParams.set('page',String(i+1));
         return fetch(u.toString()).then(r=>{if(!r.ok)throw new Error('TMDB '+r.status);return r.json();});
       }));
       const raw=requests.filter(x=>x.status==='fulfilled').flatMap(x=>x.value.results||[]);
       const seen=new Set();
       const fresh=raw.filter(r=>(r.title||r.original_title)&&r.id&&!seen.has(r.id)&&seen.add(r.id)).map(toMovie);
       if(fresh.length){
         // Prefer fresh data, but use a valid cache to top up if the API partially failed.
         let prior=[];try{prior=cineRead(cacheKey,[]);}catch(_){}
         const combined=[...fresh,...(Array.isArray(prior)?prior:[])];
         const ids=new Set(apiMovies.map(m=>m.tmdbId));
         combined.forEach(m=>{if(m&&m.tmdbId&&!ids.has(m.tmdbId)){ids.add(m.tmdbId);apiMovies.push(m);}});
         publish();
         try{cineWrite(cacheKey,yearArg?fresh.slice(0,200):apiMovies.slice(0,200));}catch(_){}
       }else if(!apiMovies.length){
         const status=document.getElementById('datasetStatus');
         if(status)status.textContent='이 구역은 API 호출 구역입니다';
                   apiFailed=true;
                   if(state.activeTab==='browse')updateBrowse();
       }
       // Enrich runtimes in the background; don't block the 200 movie list.
       let idx=0;
       const workers=Array.from({length:8},async()=>{
         while(idx<apiMovies.length){
           const m=apiMovies[idx++];if(m.runtime||!m.tmdbId)continue;
           try{
             const u=new URL(`https://api.themoviedb.org/3/movie/${m.tmdbId}`);
             u.searchParams.set('api_key',TMDB_API_KEY);u.searchParams.set('language','ko-KR');
             const r=await fetch(u.toString());if(r.ok){const d=await r.json();m.runtime=Number(d.runtime)||null;}
           }catch(_){}
         }
       });
       Promise.all(workers).then(()=>{try{cineWrite(cacheKey,yearArg?apiMovies.filter(m=>Number(m.year)===Number(yearArg)).slice(-200):apiMovies.slice(0,200));}catch(_){}if(state.activeTab==='browse')updateBrowse();});
       return apiMovies;
     }catch(err){
       console.warn('TMDB catalog load failed',err);
               if(state.activeTab==='browse')updateBrowse();
        throw err;
     }
   })();
   apiCatalogPromises.set(yearKey,task);
   return task;
 }

 let apiSearchTimer=null, apiSearchToken=0;
 /* ===== 포스터: 이미지가 있으면 이미지, 없거나 실패하면 회색 자리표시자 ===== */
 const TMDB_API_KEY = "b58ad2e4deeca12db6c96c4cc95dfc62";
 const TMDB_IMAGE = 'https://image.tmdb.org/t/p/w500';
 const POSTER_CACHE = 'cinepickPosterCacheV3';
 const phHTML = m => `<span class="ph">${ICON.film}<b>${esc((m && m.title) || '')}</b><small class="poster-status">${m && m.posterStatus === 'loading' ? '포스터 찾는 중…' : m && m.posterStatus === 'error' ? '포스터 연결 실패' : m && m.posterStatus === 'missing' ? '등록된 포스터 없음' : '포스터 준비 중'}</small></span>`;
 const imgHTML = m => `<img class="pimg" src="${esc(m.poster)}" alt="${esc(m.title)} 포스터" loading="lazy" decoding="async">`;
 const posterHTML = m => `<span class="pw" data-pid="${esc((m && m.id) || '')}">${m && m.poster ? imgHTML(m) : phHTML(m)}</span>`;
 function applyPoster(m){
   document.querySelectorAll('.pw').forEach(w => {
     if(w.dataset.pid === String(m.id)) w.innerHTML = m.poster ? imgHTML(m) : phHTML(m);
   });
 }
 document.addEventListener('error', e => {
   const t = e.target;
   if(t && t.tagName === 'IMG' && t.classList.contains('pimg')){
     const w = t.closest('.pw'); if(!w) return;
     const m = byId(w.dataset.pid);
     if(m) { m.poster = ''; m.posterStatus = 'error'; }
     w.innerHTML = phHTML(m || {title:'',posterStatus:'error'});
   }
 }, true);
 const posterTitleKey = value => String(value || '').toLocaleLowerCase('ko-KR').normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '');
 function loadPosterCache(){
   try {
     const c = cineRead(POSTER_CACHE,{});
     localMovies.forEach(m => {
       const saved = c[m.id];
       if(saved && saved.titleKey === posterTitleKey(m.title) && String(saved.year) === String(m.year) && typeof saved.url === 'string' && saved.url.startsWith(TMDB_IMAGE + '/')) m.poster = saved.url;
     });
   } catch(e) { /* 캐시 오류는 무시하고 새로 검색 */ }
 }
 function posterNameMatches(result, aliases){
   const names = [result.title, result.original_title].filter(Boolean).map(posterTitleKey);
   const keys = aliases.map(posterTitleKey).filter(Boolean);
   for(const name of names){
     for(const key of keys){
       if(name === key) return true;
       if(key.length >= 5 && name.length >= 5 && (name.includes(key) || key.includes(name))) return true;
     }
   }
   return false;
 }
 async function searchPoster(m){
   const aliases = [...new Set([m.title, m.en].filter(Boolean))];
   const queries = [];
   if(m.title) queries.push({lang:'ko-KR',q:m.title});
   if(m.en) queries.push({lang:'en-US',q:m.en});
   for(const {lang,q} of queries){
     const url = new URL('https://api.themoviedb.org/3/search/movie');
     url.searchParams.set('api_key', TMDB_API_KEY);
     url.searchParams.set('query', q);
     url.searchParams.set('language', lang);
     url.searchParams.set('include_adult', 'false');
     if(m.year) url.searchParams.set('year', String(m.year));
     const res = await fetch(url.toString());
     if(!res.ok) throw new Error('TMDB ' + res.status);
     const data = await res.json();
     const hits = (data.results || []).filter(r => r.poster_path && posterNameMatches(r, aliases));
     const exactYear = hits.find(r => String((r.release_date || '').slice(0,4)) === String(m.year));
     if(exactYear) return exactYear;
     const nearYear = hits.find(r => { const y = Number((r.release_date || '').slice(0,4)); return y && m.year && Math.abs(y - Number(m.year)) <= 1; });
     if(nearYear) return nearYear;
   }
   return null;
 }
 async function loadTMDBPosters(){
   const pending = localMovies.filter(m => !m.poster);
   const found = {};
   let index = 0, failed = 0, missing = 0;
   const workers = Array.from({length:4}, async () => {
     while(index < pending.length){
       const m = pending[index++];
       m.posterStatus = 'loading';
       try {
         const hit = await searchPoster(m);
         if(hit && hit.poster_path){
           m.poster = TMDB_IMAGE + hit.poster_path;
           m.posterStatus = 'loaded';
           found[m.id] = {url:m.poster, titleKey:posterTitleKey(m.title), year:m.year};
         } else { m.posterStatus = 'missing'; missing++; }
         applyPoster(m);
       } catch(e) {
         m.posterStatus = 'error'; failed++;
         applyPoster(m);
         console.warn('포스터 검색 실패:', m.title, e);
       }
     }
   });
   await Promise.all(workers);
   try {
     const previous = cineRead(POSTER_CACHE,{});
     cineWrite(POSTER_CACHE, {...previous, ...found});
   } catch(e) { /* 저장 공간이 없어도 현재 화면은 유지 */ }
   const status = document.getElementById('datasetStatus');
   if(status) status.textContent = failed ? `포스터 완료 · ${failed}편 연결 오류` : missing ? `포스터 완료 · ${missing}편 포스터 미등록` : '포스터 모두 확인 완료';
 }

 const moodOptions = [
 {name:'신나는',icon:ICON.bolt,desc:'에너지를 끌어올리고 싶을 때'},
 {name:'지침',icon:ICON.cloud,desc:'편하게 쉬어가고 싶을 때'},
 {name:'센치한',icon:ICON.moon,desc:'감정과 여운에 잠기고 싶을 때'},
 {name:'설레는',icon:ICON.heart,desc:'두근거리는 이야기가 필요할 때'},
 {name:'울적한',icon:ICON.umbrella,desc:'마음을 다독이고 싶을 때'},
 {name:'심심한',icon:ICON.sparkle,desc:'재미있게 기분 전환하고 싶을 때'}
 ];
 const TITLES = ['우유부단 견습생','선택 고민 해결사','룰렛 단골','영화 고르기 달인','시네픽 마스터'];
 const lvInfo = total => { const lv = Math.floor(total/10) + 1; return {lv, cur: total % 10, next: 10 - total % 10, name: TITLES[Math.min(lv, TITLES.length) - 1]}; };

 const defaultState = {activeTab:'home',step:1,mood:null,maxRuntime:null,movie:null,candidates:[],lastMovieId:null,spinning:false,showWheel:false,wheelRot:0,fromRoulette:false,tab:'tickets',lvUp:null,delId:null};
 let state = {...defaultState};
 let toastTimeout = null, decideTimer = null, spinTimeout = null;
 const $ = sel => document.querySelector(sel);
 const workspace = $('#workspace');
 const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 /* 저장소: 티켓(savedTickets)과 보관(bookmarkedIds). 저장이 막혀도 창을 닫기 전까지는 메모리로 유지 */
 const mem = {tickets:[], bm:[]};
 function rd(key, fb){ const v=cineRead(key,mem[fb]); return v===null?mem[fb]:v; }
 function wr(key, fb, val){ mem[fb]=val; return cineWrite(key,val); }
 const tickets = () => rd('savedTickets', 'tickets');
 const bookmarks = () => rd('bookmarkedIds', 'bm');
 const viewBookmarks = () => { let u=null; try{u=cineAuthSession();}catch(e){} return u ? bookmarks() : []; };
 const saveTickets = v => wr('savedTickets', 'tickets', v);
 const saveBm = v => wr('bookmarkedIds', 'bm', v);
 const recentMovies=()=>{const v=cineRead('recentMovieIds',[]);return Array.isArray(v)?v:[];};
 const saveRecent=v=>cineWrite('recentMovieIds',Array.isArray(v)?v:[]);
 const byId = id => movies.find(m => m.id === id);
 // 리뷰 예시 22편에 필요한 영화 데이터가 카탈로그에 없으면 보조 데이터로 추가합니다.
 const seededReviewMovies = window.CINEPICK_DATA.seededReviewMovies;
 seededReviewMovies.forEach(m=>{if(!movies.some(x=>x.title===m.title))movies.push(m);});
 const communityReviews = window.CINEPICK_DATA.communityReviews;
 // 각 영화에 예시 리뷰를 2개씩 추가해 영화별 리뷰를 최소 3개로 구성합니다.\n const additionalCommunityReviews = [{"id": "seed_01_02", "movieId": "seed_movie_01", "movieTitle": "인터스텔라", "user": "시네픽 관객", "rating": 4.5, "date": "22일 전", "title": "시간을 넘어 전해지는 마음", "review": "과학적인 설정이 낯설어도 가족을 향한 감정이 중심을 잡아줘서 끝까지 따라갈 수 있었다. 우주를 배경으로 하지만 결국 가장 크게 다가오는 건 사람 사이의 사랑이었다.", "likes": 0}, {"id": "seed_01_03", "movieId": "seed_movie_01", "movieTitle": "인터스텔라", "user": "시네픽 관객", "rating": 5.0, "date": "23일 전", "title": "웅장한 우주보다 작은 감정이 기억난다", "review": "블랙홀과 우주 장면의 규모가 압도적이었고 음악도 정말 잘 어울렸다. 다 보고 나니 거대한 우주 속에서 우리가 소중하게 여기는 것이 무엇인지 생각하게 됐다.", "likes": 0}, {"id": "seed_02_02", "movieId": "seed_movie_02", "movieTitle": "라라랜드", "user": "시네픽 관객", "rating": 4.5, "date": "24일 전", "title": "꿈과 사랑 사이에서", "review": "화려한 음악과 춤이 즐거웠지만 두 사람이 각자의 길을 선택하는 과정이 더 오래 남았다. 현실적인 선택이라서 마지막이 더 아련하게 느껴졌다.", "likes": 0}, {"id": "seed_02_03", "movieId": "seed_movie_02", "movieTitle": "라라랜드", "user": "시네픽 관객", "rating": 5.0, "date": "25일 전", "title": "엔딩 장면이 계속 생각난다", "review": "색감과 재즈 음악만으로도 충분히 매력적인데, 마지막에 스쳐 지나가는 다른 가능성까지 보여줘서 여운이 깊었다. 보고 나서 한동안 음악을 다시 찾아 들었다.", "likes": 0}, {"id": "seed_03_02", "movieId": "seed_movie_03", "movieTitle": "트루먼 쇼", "user": "시네픽 관객", "rating": 4.5, "date": "26일 전", "title": "익숙한 일상이 낯설어지는 순간", "review": "처음에는 독특한 설정의 코미디라고 생각했는데 볼수록 자유와 선택에 관한 이야기라는 점이 선명해졌다. 마지막 선택이 특히 통쾌했다.", "likes": 0}, {"id": "seed_03_03", "movieId": "seed_movie_03", "movieTitle": "트루먼 쇼", "user": "시네픽 관객", "rating": 5.0, "date": "27일 전", "title": "나답게 산다는 것", "review": "주변의 모든 것이 정해져 있다면 나는 그걸 알아차릴 수 있을까 하는 생각이 들었다. 가볍게 시작하지만 보고 난 뒤에는 질문을 많이 남기는 영화다.", "likes": 0}, {"id": "seed_04_02", "movieId": "seed_movie_04", "movieTitle": "쇼생크 탈출", "user": "시네픽 관객", "rating": 4.5, "date": "28일 전", "title": "희망을 놓지 않는다는 것", "review": "긴 러닝타임에도 인물들의 관계와 변화가 차근차근 쌓여 지루하지 않았다. 마지막에 퍼즐이 맞춰지는 순간 큰 해방감을 느꼈다.", "likes": 0}, {"id": "seed_04_03", "movieId": "seed_movie_04", "movieTitle": "쇼생크 탈출", "user": "시네픽 관객", "rating": 5.0, "date": "29일 전", "title": "마지막을 위해 쌓아 올린 이야기", "review": "작은 장면들이 후반부에 의미를 갖게 되는 구성이 좋았다. 절망적인 상황에서도 자신만의 방식으로 희망을 지켜내는 모습이 인상 깊었다.", "likes": 0}, {"id": "seed_05_02", "movieId": "seed_movie_05", "movieTitle": "인턴", "user": "시네픽 관객", "rating": 4.5, "date": "30일 전", "title": "함께 일하고 싶은 어른", "review": "세대 차이를 갈등으로만 그리지 않고 서로에게 배울 점이 있다는 식으로 풀어내서 편안하게 봤다. 벤의 차분함이 특히 좋았다.", "likes": 0}, {"id": "seed_05_03", "movieId": "seed_movie_05", "movieTitle": "인턴", "user": "시네픽 관객", "rating": 5.0, "date": "31일 전", "title": "잔잔하게 기분 좋아지는 영화", "review": "큰 사건보다 사람을 대하는 태도와 사소한 배려가 중심이라 부담 없이 즐겼다. 일과 관계에 지쳤을 때 다시 보고 싶은 작품이다.", "likes": 0}, {"id": "seed_06_02", "movieId": "seed_movie_06", "movieTitle": "타이타닉", "user": "시네픽 관객", "rating": 4.5, "date": "32일 전", "title": "아름다워서 더 아픈 사랑", "review": "두 인물이 가까워지는 과정이 자연스러워서 비극이 다가올수록 마음이 무거워졌다. 배의 규모와 침몰 장면도 오래 기억에 남는다.", "likes": 0}, {"id": "seed_06_03", "movieId": "seed_movie_06", "movieTitle": "타이타닉", "user": "시네픽 관객", "rating": 5.0, "date": "33일 전", "title": "사랑과 생존을 함께 그린 대작", "review": "유명한 장면을 알고 봤는데도 감정적으로 몰입하게 됐다. 화려한 볼거리뿐 아니라 각 인물이 위기에서 보이는 선택도 인상적이었다.", "likes": 0}, {"id": "seed_07_02", "movieId": "seed_movie_07", "movieTitle": "기생충", "user": "시네픽 관객", "rating": 4.5, "date": "34일 전", "title": "웃음 뒤에 남는 씁쓸함", "review": "초반에는 블랙코미디처럼 웃으며 봤는데 분위기가 바뀌는 순간부터 긴장을 놓을 수 없었다. 공간을 활용한 연출이 정말 치밀하다.", "likes": 0}, {"id": "seed_07_03", "movieId": "seed_movie_07", "movieTitle": "기생충", "user": "시네픽 관객", "rating": 5.0, "date": "35일 전", "title": "장면마다 의미가 숨어 있다", "review": "계층의 차이를 설명으로 말하기보다 집과 계단, 시선으로 보여주는 방식이 좋았다. 보고 나서 앞부분을 다시 떠올리게 되는 영화다.", "likes": 0}, {"id": "seed_08_02", "movieId": "seed_movie_08", "movieTitle": "벌새", "user": "시네픽 관객", "rating": 4.5, "date": "36일 전", "title": "조용하지만 선명한 성장통", "review": "큰 사건이 없어도 한 사람의 마음이 얼마나 복잡하게 흔들리는지 섬세하게 담아냈다. 사소한 대화와 표정들이 현실적으로 느껴졌다.", "likes": 0}, {"id": "seed_08_03", "movieId": "seed_movie_08", "movieTitle": "벌새", "user": "시네픽 관객", "rating": 5.0, "date": "37일 전", "title": "그 시절의 나를 떠올리게 한다", "review": "누군가에게는 별일 아닌 하루가 당사자에게는 커다란 사건일 수 있다는 점이 와닿았다. 천천히 감정을 따라가게 만드는 작품이다.", "likes": 0}, {"id": "seed_09_02", "movieId": "seed_movie_09", "movieTitle": "식스 센스", "user": "시네픽 관객", "rating": 4.5, "date": "38일 전", "title": "두 번째 관람이 기다려지는 반전", "review": "반전을 알고 나서도 인물들의 감정과 단서들을 다시 확인하고 싶어졌다. 놀라움뿐 아니라 외로움과 위로를 다루는 점도 좋았다.", "likes": 0}, {"id": "seed_09_03", "movieId": "seed_movie_09", "movieTitle": "식스 센스", "user": "시네픽 관객", "rating": 5.0, "date": "39일 전", "title": "공포보다 슬픔이 오래 남았다", "review": "무섭게 만드는 장면도 있지만 아이가 겪는 두려움과 어른의 마음이 더 기억에 남았다. 마지막을 보고 나면 영화의 분위기가 다르게 느껴진다.", "likes": 0}, {"id": "seed_10_02", "movieId": "seed_movie_10", "movieTitle": "그랜드 부다페스트 호텔", "user": "시네픽 관객", "rating": 4.5, "date": "40일 전", "title": "한 장면도 놓치기 아까운 색감", "review": "대칭적인 화면과 독특한 색 조합이 동화책을 보는 듯했다. 빠르게 오가는 대사와 엉뚱한 사건들도 영화의 리듬을 살려줬다.", "likes": 0}, {"id": "seed_10_03", "movieId": "seed_movie_10", "movieTitle": "그랜드 부다페스트 호텔", "user": "시네픽 관객", "rating": 5.0, "date": "41일 전", "title": "기묘하고 사랑스러운 호텔 이야기", "review": "화면 구석구석까지 정돈된 미장센이 인상적이었다. 유쾌한 모험 속에 지나간 시대와 사람들에 대한 쓸쓸함도 담겨 있어 좋았다.", "likes": 0}, {"id": "seed_11_02", "movieId": "seed_movie_11", "movieTitle": "7번방의 선물", "user": "시네픽 관객", "rating": 4.5, "date": "42일 전", "title": "웃음과 눈물이 함께 온다", "review": "코미디 장면에서 웃다가도 부녀의 관계를 생각하면 마음이 아팠다. 감정을 직접적으로 건드리는 이야기라 가족의 소중함을 떠올리게 했다.", "likes": 0}, {"id": "seed_11_03", "movieId": "seed_movie_11", "movieTitle": "7번방의 선물", "user": "시네픽 관객", "rating": 5.0, "date": "43일 전", "title": "사랑하는 마음은 분명하게 전해진다", "review": "이야기의 전개가 다소 극적이지만 주인공들이 서로를 아끼는 마음은 진하게 느껴졌다. 마지막까지 감정선을 따라가게 됐다.", "likes": 0}, {"id": "seed_12_02", "movieId": "seed_movie_12", "movieTitle": "부산행", "user": "시네픽 관객", "rating": 4.5, "date": "44일 전", "title": "좁은 공간에서 커지는 긴장감", "review": "기차라는 제한된 공간을 활용해 속도감 있게 이야기를 끌고 간다. 액션뿐 아니라 위기 속에서 드러나는 인물들의 태도도 흥미로웠다.", "likes": 0}, {"id": "seed_12_03", "movieId": "seed_movie_12", "movieTitle": "부산행", "user": "시네픽 관객", "rating": 5.0, "date": "45일 전", "title": "재난 속에서 보이는 사람들의 선택", "review": "누가 살아남는가보다 어떤 사람이 되는가를 생각하게 했다. 긴박한 장면 사이에 감정적인 순간이 있어서 더 몰입했다.", "likes": 0}, {"id": "seed_13_02", "movieId": "seed_movie_13", "movieTitle": "이터널 선샤인", "user": "시네픽 관객", "rating": 4.5, "date": "46일 전", "title": "기억을 지워도 남는 감정", "review": "독특한 구성 덕분에 사랑했던 순간과 상처가 뒤섞여 보이는 방식이 인상적이었다. 관계의 좋은 면과 힘든 면을 모두 생각하게 한다.", "likes": 0}, {"id": "seed_13_03", "movieId": "seed_movie_13", "movieTitle": "이터널 선샤인", "user": "시네픽 관객", "rating": 5.0, "date": "47일 전", "title": "사랑의 기억을 다시 들여다보다", "review": "아름답기만 한 사랑이 아니라 서툴고 불완전한 관계를 보여줘서 공감됐다. 색감과 음악도 몽환적인 분위기를 잘 만들었다.", "likes": 0}, {"id": "seed_14_02", "movieId": "seed_movie_14", "movieTitle": "탑건: 매버릭", "user": "시네픽 관객", "rating": 4.5, "date": "48일 전", "title": "극장에서 봐야 할 비행 장면", "review": "비행 장면의 속도감과 현장감이 압도적이었다. 익숙한 영웅 서사지만 훈련 과정과 팀워크가 더해져 끝까지 재미있게 봤다.", "likes": 0}, {"id": "seed_14_03", "movieId": "seed_movie_14", "movieTitle": "탑건: 매버릭", "user": "시네픽 관객", "rating": 5.0, "date": "49일 전", "title": "세월이 흘러도 멋있는 귀환", "review": "전작을 몰라도 이해하기 어렵지 않았고 액션의 완성도가 높았다. 인물들의 관계와 책임감까지 담아내서 단순한 볼거리로 끝나지 않았다.", "likes": 0}, {"id": "seed_15_02", "movieId": "seed_movie_15", "movieTitle": "리틀 포레스트", "user": "시네픽 관객", "rating": 4.5, "date": "50일 전", "title": "계절을 따라 쉬어가는 시간", "review": "음식 만드는 장면과 계절의 변화가 편안해서 보는 내내 마음이 차분해졌다. 바쁜 일상에서 잠깐 멈추고 싶을 때 떠오를 영화다.", "likes": 0}, {"id": "seed_15_03", "movieId": "seed_movie_15", "movieTitle": "리틀 포레스트", "user": "시네픽 관객", "rating": 5.0, "date": "51일 전", "title": "소박한 한 끼의 위로", "review": "화려한 사건 없이도 충분히 따뜻한 이야기가 될 수 있다는 걸 보여준다. 음식과 자연을 담은 화면이 좋아서 천천히 다시 보고 싶다.", "likes": 0}, {"id": "seed_16_02", "movieId": "seed_movie_16", "movieTitle": "인셉션", "user": "시네픽 관객", "rating": 4.5, "date": "52일 전", "title": "생각할수록 복잡해지는 꿈", "review": "꿈속의 꿈이라는 설정을 시각적으로 풀어내는 방식이 흥미로웠다. 설명을 따라가느라 집중해야 하지만 액션과 음악이 몰입을 도와준다.", "likes": 0}, {"id": "seed_16_03", "movieId": "seed_movie_16", "movieTitle": "인셉션", "user": "시네픽 관객", "rating": 5.0, "date": "53일 전", "title": "열린 결말이 주는 재미", "review": "마지막 장면을 어떻게 해석할지 사람들과 이야기하는 재미가 있다. 복잡한 구조 안에서도 인물의 감정적인 동기가 중심에 있어 좋았다.", "likes": 0}, {"id": "seed_17_02", "movieId": "seed_movie_17", "movieTitle": "헤어질 결심", "user": "시네픽 관객", "rating": 4.5, "date": "54일 전", "title": "말보다 시선이 많은 영화", "review": "대사로 다 설명하지 않는 감정들이 배우들의 표정과 화면 구성으로 전달됐다. 한 번에 이해하기보다 장면을 곱씹을수록 매력이 커진다.", "likes": 0}, {"id": "seed_17_03", "movieId": "seed_movie_17", "movieTitle": "헤어질 결심", "user": "시네픽 관객", "rating": 5.0, "date": "55일 전", "title": "안개처럼 남아 있는 마음", "review": "촬영과 편집, 음악이 인물들의 거리감을 섬세하게 표현했다. 사랑과 의심이 뒤섞인 분위기가 독특해서 보고 난 뒤에도 쉽게 정리되지 않았다.", "likes": 0}, {"id": "seed_18_02", "movieId": "seed_movie_18", "movieTitle": "패터슨", "user": "시네픽 관객", "rating": 4.5, "date": "56일 전", "title": "평범한 하루를 바라보는 시선", "review": "매일 비슷한 일상 속에서도 작은 발견과 창작이 가능하다는 점이 좋았다. 조용한 리듬이 처음엔 낯설지만 어느새 편안해졌다.", "likes": 0}, {"id": "seed_18_03", "movieId": "seed_movie_18", "movieTitle": "패터슨", "user": "시네픽 관객", "rating": 5.0, "date": "57일 전", "title": "작은 반복이 만들어내는 아름다움", "review": "극적인 사건을 기대하면 심심할 수 있지만 일상의 소리와 풍경을 좋아한다면 잘 맞을 영화다. 소소한 장면들이 오래 기억에 남는다.", "likes": 0}, {"id": "seed_19_02", "movieId": "seed_movie_19", "movieTitle": "유전", "user": "시네픽 관객", "rating": 4.5, "date": "58일 전", "title": "불편한 분위기를 끝까지 밀어붙인다", "review": "갑작스러운 놀람보다 화면과 소리로 불안을 쌓아가는 연출이 인상적이었다. 가족 사이의 긴장까지 공포로 이어져 보고 나서도 찜찜함이 남았다.", "likes": 0}, {"id": "seed_19_03", "movieId": "seed_movie_19", "movieTitle": "유전", "user": "시네픽 관객", "rating": 5.0, "date": "59일 전", "title": "보고 나서 해석을 찾아보게 된다", "review": "상징과 복선이 많아 한 번에 정리하기 어렵지만 그 점이 오히려 흥미로웠다. 배우들의 표정 연기가 공포감을 크게 살렸다.", "likes": 0}, {"id": "seed_20_02", "movieId": "seed_movie_20", "movieTitle": "위플래쉬", "user": "시네픽 관객", "rating": 4.5, "date": "60일 전", "title": "완벽을 향한 집착의 대가", "review": "연습 장면의 리듬과 편집이 강렬해서 공연 장면마다 숨을 죽이게 됐다. 열정과 압박의 경계가 어디인지 생각하게 만든다.", "likes": 0}, {"id": "seed_20_03", "movieId": "seed_movie_20", "movieTitle": "위플래쉬", "user": "시네픽 관객", "rating": 5.0, "date": "61일 전", "title": "마지막 연주가 모든 걸 압도한다", "review": "두 인물의 대립이 팽팽하게 이어져 긴장감이 높았다. 성공을 위해 어디까지 감수해야 하는지 쉽게 답하기 어려운 질문을 남겼다.", "likes": 0}, {"id": "seed_21_02", "movieId": "seed_movie_21", "movieTitle": "돈 룩 업", "user": "시네픽 관객", "rating": 4.5, "date": "62일 전", "title": "웃기지만 마냥 웃을 수 없다", "review": "과장된 풍자처럼 보이지만 현실의 무관심과 정보 소비 방식을 떠올리게 했다. 인물들의 반응이 우스우면서도 답답하게 느껴졌다.", "likes": 0}, {"id": "seed_21_03", "movieId": "seed_movie_21", "movieTitle": "돈 룩 업", "user": "시네픽 관객", "rating": 5.0, "date": "63일 전", "title": "불편한 현실을 코미디로 비추다", "review": "빠른 대사와 유명 배우들의 연기가 재미있었고, 사회가 중요한 경고를 대하는 태도를 생각하게 했다. 메시지가 직접적이지만 토론거리가 많다.", "likes": 0}, {"id": "seed_22_02", "movieId": "seed_movie_22", "movieTitle": "주토피아", "user": "시네픽 관객", "rating": 4.5, "date": "64일 전", "title": "편견을 넘어서는 우정", "review": "귀여운 동물 캐릭터와 추리극의 재미가 잘 어울렸다. 편견을 다루는 주제도 어렵지 않게 전달돼 여러 연령대가 함께 보기 좋다.", "likes": 0}, {"id": "seed_22_03", "movieId": "seed_movie_22", "movieTitle": "주토피아", "user": "시네픽 관객", "rating": 5.0, "date": "65일 전", "title": "다시 봐도 발견할 요소가 많다", "review": "도시의 구역마다 다른 분위기를 만드는 설정이 재미있었다. 주디와 닉의 관계가 변화하는 과정도 자연스러워서 기분 좋게 봤다.", "likes": 0}];\n communityReviews.push(...additionalCommunityReviews);\n const foodEmoji = m => '';
 const foodBadge = m => '';
 const titleOf = t => (byId(t.movieId) || {title:'삭제된 영화'}).title;
 const todayStr = () => { const d = new Date(); return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`; };
 const issuedToday = m => tickets().find(t => t.movieId === m.id && t.savedDate === todayStr());

 function showToast(message){ const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimeout); toastTimeout = setTimeout(() => el.classList.remove('show'), 2600); }
 function filteredMovies(){ return movies.filter(m => (!state.mood || m.moods.includes(state.mood))); }

 function requireCineLogin(message='로그인 후 이용해주세요.'){
   if(cineAuthSession()) return true;
   const mr=document.getElementById('modalRoot'); if(mr) mr.innerHTML='';
   state.activeTab='mypage';
   state.q='';
   render();
   showToast(message);
   window.scrollTo(0,0);
   return false;
 }
 function setStep(step){
 if(!requireCineLogin('영화 선택 기능은 로그인 후 이용해주세요.')) return;
 if(step === 2) step = 3;
 if(step === 3 && !state.mood){ showToast('먼저 지금의 기분을 선택해 주세요.'); state.step = 1; render(); return; }
 if((step === 4 || step === 5) && !state.movie){ showToast('먼저 룰렛으로 영화를 추천받아 주세요.'); state.step = state.mood ? 3 : 1; render(); return; }
 if(step !== 5) state.lvUp = null;
 state.delId = null;
 state.step = step;
 state.activeTab = 'recommend';
 render();
 }
 function header(step, title, description, status){
 return `<div class="workspace-head"><div><h3>${title}</h3><p>${description}</p></div><span class="status-pill">${status}</span></div>`;
 }
 function chip(label, value){ return `<span class="chip"><em>${label}</em> ${value}</span>`; }

 function renderMood(){
 workspace.innerHTML = `<div class="content mood-content"><div class="mood-intro"><span class="mood-intro-kicker">CINEPICK · MOOD PICK</span><h3>오늘, 어떤 마음으로<br>영화를 보고 싶나요?</h3><p>지금의 감정을 골라보세요.<br>그 기분에 어울리는 영화로 이어질게요.</p><div class="mood-intro-orb"></div></div><div class="section-row"><h4>오늘 밤의 무드</h4><span>하나만 선택</span></div><div class="mood-grid">${moodOptions.map(m => `<button class="mood-card ${state.mood===m.name?'selected':''}" data-mood="${m.name}" aria-pressed="${state.mood===m.name}"><span class="checkmark">${ICON.check}</span><span class="mood-icon">${m.icon}</span><strong>${m.name}</strong><small>${m.desc}</small></button>`).join('')}</div><div class="selection-summary">${state.mood ? chip('선택한 기분', state.mood) : '<span class="chip">아직 선택하지 않았어요</span>'}</div><div class="actions"><button class="btn primary" id="toDuration" ${state.mood?'':'disabled'}>이 기분으로 영화 찾기 <span class="mood-button-arrow">↗</span></button></div></div>`;
 workspace.querySelectorAll('[data-mood]').forEach(b => b.addEventListener('click', () => { if(!requireCineLogin('기분 선택은 로그인 후 이용해주세요.')) return; state.mood = b.dataset.mood; state.movie = null; state.candidates = []; state.lastMovieId = null; renderMood(); updateNavigation(); }));
 $('#toDuration').addEventListener('click', () => { state.maxRuntime = null; state.candidates = filteredMovies(); state.showWheel = true; setStep(3); });
 }
 function renderDuration(){
 // 시간 제한 선택 단계는 제거했습니다. 기분 선택 다음에는 후보 목록으로 이동합니다.
 state.maxRuntime = null;
 state.candidates = filteredMovies();
 state.showWheel = false;
 state.step = 3;
 renderWheel();
 }
 function renderWheel(){
 const candidates = filteredMovies(); state.candidates = candidates;
 if(!candidates.length){ renderRecovery('noCandidates'); return; }
 if(!state.showWheel){
 workspace.innerHTML = header(3,'조건에 맞는 영화가 모였어요','목록에서 직접 선택하거나, 결정이 어렵다면 룰렛에 맡겨보세요.','후보 ' + candidates.length + '편') +
 `<div class="content"><div class="selection-summary">${chip('기분', state.mood || '전체')}${chip('후보', candidates.length + '편')}</div><div class="divider"></div><div class="section-row"><h4>지금 볼 수 있는 영화</h4><span>조건에 맞는 후보만 표시</span></div><div class="candidate-list">${candidates.map(m => `<article class="candidate-card"><div class="candidate-poster">${posterHTML(m)}</div><div class="candidate-info"><h4>${m.title}${foodBadge(m)}</h4><div class="candidate-meta">${m.year} · ${m.genre} · ${m.runtime}분</div><p>${m.overview}</p><div class="candidate-tags"><span>${m.moods.includes(state.mood) ? state.mood : m.moods[0]}</span><span>${m.food}</span></div></div><button class="btn primary candidate-pick" data-pick-movie="${m.id}">이 영화 선택</button></article>`).join('')}</div><div class="actions"><button class="btn" id="editConditions">${ICON.arrowL}조건 수정</button><button class="btn primary" id="openWheel">랜덤으로 한 편 고르기</button></div></div>`;
 workspace.querySelectorAll('[data-pick-movie]').forEach(b => b.addEventListener('click', () => {
 const picked = byId(b.dataset.pickMovie); if(!picked) return;
 state.movie = picked; state.lastMovieId = picked.id; setStep(4);
 }));
 $('#editConditions').addEventListener('click', () => setStep(1));
 $('#openWheel').addEventListener('click', () => { state.showWheel = true; renderWheel(); });
 return;
 }
 const wheelSize = 8, segDeg = 360 / wheelSize;
 const pt = (deg, r) => { const a = deg * Math.PI / 180; return [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)]; };
 const colors = ['#24183B','#38215D','#5A3294','#8B5CF6','#30204F','#6D42B5','#211632','#A879FF'];
 const segs = Array.from({length:wheelSize},(_,i)=>{
   const a0=i*segDeg,a1=a0+segDeg,[x0,y0]=pt(a0,96),[x1,y1]=pt(a1,96);
   const fill=colors[i%colors.length];
   return `<path d="M0 0 L${x0} ${y0} A96 96 0 0 1 ${x1} ${y1} Z" style="fill:${fill};stroke:var(--line-strong);stroke-width:1.2"/>`;
 }).join('');
 workspace.innerHTML = header(3,'운명에 맡겨볼까요?','룰렛이 멈춘 영화에 10초 안에 결정해요. 고민은 짧게!','후보 ' + candidates.length + '편') +
 `<div class="content"><div class="wheel-layout"><div class="wheel-wrap"><div class="wheel-pointer" aria-hidden="true"></div><svg class="roulette" id="wheel" viewBox="-100 -100 200 200" role="img" aria-label="후보 영화 ${candidates.length}편 룰렛" style="transform:rotate(${state.wheelRot}deg)"><circle r="98" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/>${segs}<circle r="14" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.2"/><text text-anchor="middle" dominant-baseline="central" style="font-size:12px"></text></svg></div><div class="wheel-panel"><h4>이번 밤의 후보</h4><p>후보 전체에서 한 편을 무작위로 골라요.</p><div class="condition-list"><div class="condition-line"><span>현재 기분</span><strong>${state.mood}</strong></div><div class="condition-line"><span>추천 후보</span><strong>${candidates.length}편</strong></div><div class="condition-line"><span>결정 시간</span><strong>10초</strong></div></div><div class="spin-note" id="spinNote"></div><button class="btn primary full" id="spinButton">룰렛 돌리기</button><button class="btn full" id="backCandidates" style="margin-top:8px">후보 보기</button><button class="btn full" id="editConditions" style="margin-top:8px">조건 수정하기</button></div></div></div>`;
 $('#spinButton').addEventListener('click', spinRoulette);
 $('#backCandidates').addEventListener('click', () => { state.showWheel = false; renderWheel(); });
 $('#editConditions').addEventListener('click', () => setStep(1));
 }
 function spinRoulette(){
 if(state.spinning) return;
 const candidates = filteredMovies();
 if(!candidates.length){ renderRecovery('noCandidates'); return; }
 let pool = candidates.filter(m => m.id !== state.lastMovieId); if(!pool.length) pool = candidates;
 const pick = pool[Math.floor(Math.random() * pool.length)];
 const segDeg = 360 / 8;
 const target = Math.floor(Math.random()*8)*segDeg + segDeg/2;
 const jitter = (Math.random() - 0.5) * segDeg * 0.6;
 const base = state.wheelRot;
 state.wheelRot = base + 360 * 5 + ((target - (base % 360)) + 720) % 360 + jitter;
 state.spinning = true;
 const wheel = $('#wheel'), button = $('#spinButton'), note = $('#spinNote');
 button.disabled = true; button.textContent = '룰렛이 도는 중…'; note.textContent = '어떤 영화에 멈출까요?';
 $('#backCandidates').disabled = true; $('#editConditions').disabled = true;
 if(wheel){ void wheel.getBoundingClientRect(); wheel.style.transform = `rotate(${state.wheelRot}deg)`; }
 const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
 spinTimeout = setTimeout(() => { state.spinning = false; state.movie = pick; state.lastMovieId = pick.id; state.fromRoulette = true; note.textContent = `${pick.title}!`; spinTimeout = setTimeout(() => setStep(4), 500); }, reduce ? 300 : 3200);
 }
 function posterMarkup(movie){ return `<div class="poster">${posterHTML(movie)}</div>`; }
 const bmLabel = m => viewBookmarks().includes(m.id) ? ICON.bookmarkOn + '찜 중' : ICON.bookmark + '찜';
 function toggleBm(m, btn){
 if(!cineAuthSession()){
   const mr=document.getElementById('modalRoot'); if(mr) mr.innerHTML='';
   showToast('찜하려면 로그인이 필요해요.');
   state.activeTab='mypage'; state.q=''; render(); window.scrollTo(0,0);
   return;
 }
 const cur = bookmarks(), has = cur.includes(m.id);
 const ok = saveBm(has ? cur.filter(x => x !== m.id) : [...cur, m.id]);
 if(btn && btn.hasAttribute('data-bm-search')){
   const saved=!has;
   btn.innerHTML=ICON.heart;
   btn.classList.toggle('is-saved',saved);
   btn.setAttribute('aria-pressed',String(saved));
   btn.setAttribute('aria-label',saved?'찜 해제':'찜하기');
 } else if(btn) {
   btn.innerHTML = bmLabel(m);
 }
 showToast(has ? '찜을 해제했어요.' : (ok ? '찜했어요.' : '저장하지 못했어요. 창을 닫기 전까지만 유지돼요.'));
 if(state.activeTab==='browse') updateBrowse();
 }
 /* 10초 결정 타이머: 룰렛 결과에서만 작동. 시간이 다 되면 그 영화로 자동 확정 */
 const DECIDE_SEC = 10;
 function clearTimers(){ clearInterval(decideTimer); decideTimer = null; }
 function startDecideTimer(m){
 clearTimers();
 const end = Date.now() + DECIDE_SEC * 1000;
 const bar = $('#decideBar'), num = $('#decideNum'), box = $('#decideBox');
 const tick = () => {
 const left = Math.max(0, end - Date.now()), sec = Math.ceil(left / 1000);
 if(bar) bar.style.width = (left / (DECIDE_SEC * 1000) * 100) + '%';
 if(num) num.textContent = sec;
 if(box) box.classList.toggle('urgent', sec <= 3);
 if(left <= 0){ clearTimers(); showToast('시간 끝! 룰렛이 고른 영화로 결정했어요.'); confirmMovie(m); }
 };
 tick(); decideTimer = setInterval(tick, 100);
 }
 function confirmMovie(m){
 if(!requireCineLogin('영화 확정은 로그인 후 이용해주세요.')) return;
 clearTimers();
 const confirmBtn = $('#confirmMovie');
 if (confirmBtn){ if(confirmBtn.dataset.confirming === '1') return; confirmBtn.dataset.confirming = '1'; confirmBtn.disabled = true; }
 state.fromRoulette = false;
 state.movie = m;
 issueTicket(m, true);
 const overlay = document.createElement('div');
 overlay.className = 'ticket-tear-overlay';
 overlay.setAttribute('role', 'status');
 overlay.setAttribute('aria-live', 'polite');
 overlay.innerHTML = `<div class="ticket-tear-stage"><h2 class="ticket-tear-title">이 영화로 결정!</h2><p class="ticket-tear-subtitle">오늘의 영화 티켓을 찢어 확정하고 있어요.</p><div class="tear-ticket" aria-hidden="true"><div class="tear-ticket-half tear-ticket-top"><span class="tear-mark">${ICON.film}</span><span class="tear-movie">${esc(m.title)}</span></div><div class="tear-ticket-half tear-ticket-bottom"><span>OFFICIAL PICK</span><span class="tear-code">${ICON.check}</span></div></div></div>`;
 document.body.appendChild(overlay);
 window.setTimeout(() => { overlay.remove(); const lv = state.lvUp; setStep(5); if(lv){ state.lvUp = lv; render(); } }, 1450);
 }
 function renderResult(){
 const m = state.movie;
 if(!m){ state.step = 3; renderWheel(); return; }
 const timed = state.fromRoulette;
 const timerBox = timed ? `<div class="decide-box" id="decideBox" role="timer" aria-live="off"><div class="decide-head"><span>${ICON.clock}결정까지</span><strong><span id="decideNum">${DECIDE_SEC}</span>초</strong></div><div class="decide-track"><div class="decide-bar" id="decideBar"></div></div><p>시간이 끝나면 이 영화로 자동 확정돼요. 다른 영화를 보려면 ‘후보 보기’를 누르세요.</p></div>` : '';
 workspace.innerHTML = header(4,'오늘의 추천 영화', timed ? '룰렛이 골라준 영화예요. 10초 안에 결정해 볼까요?' : '마음에 들면 확정하세요. 다른 영화가 궁금하면 후보를 다시 볼 수 있어요.', timed ? '10초 결정' : '추천 결과') +
 `<div class="content">${timerBox}<div class="result-layout"><div>${posterMarkup(m)}</div><div class="result-info"><h4>${m.title}${foodBadge(m)}</h4><p class="subline">${m.year} · ${m.genre} · ${m.runtime}분</p><div class="tags"><span class="tag">${m.moods.includes(state.mood) ? state.mood : m.moods[0]}</span><span class="tag">${m.food}</span></div><p class="overview">${m.overview}</p><div class="actions" style="justify-content:stretch"><button class="btn" id="showCandidates">후보 보기</button><button class="btn" id="tryAgain">다시 돌리기 ${ICON.refreshTrail}</button><button class="btn" id="bmBtn">${bmLabel(m)}</button><button class="btn primary" id="confirmMovie">${ICON.check}이 영화로 확정</button></div></div></div></div>`;
 $('#showCandidates').addEventListener('click', () => { clearTimers(); state.fromRoulette = false; state.showWheel = false; if(!state.mood) state.mood = m.moods[0]; setStep(3); });
 $('#tryAgain').addEventListener('click', () => { clearTimers(); if(!state.mood) state.mood = m.moods[0]; state.step = 3; state.showWheel = true; render(); setTimeout(spinRoulette, 60); });
 $('#bmBtn').addEventListener('click', e => toggleBm(m, e.currentTarget));
 $('#confirmMovie').addEventListener('click', () => confirmMovie(m));
 if(timed) startDecideTimer(m);
 updateNavigation();
 }

 function issueTicket(m, silent){
 if(!requireCineLogin('티켓 발권은 로그인 후 이용해주세요.')) return;
 const all = tickets();
 if(issuedToday(m)){ if(!silent) showToast('오늘 이미 발권한 영화예요.'); return; }
 const t = {ticketId:'t_' + Date.now().toString(36), movieId:m.id, savedDate:todayStr(), memo:''};
 const before = lvInfo(all.length), after = lvInfo(all.length + 1);
 const ok = saveTickets([t, ...all]);
 state.lvUp = after.lv > before.lv ? after : null;
 showToast(ok ? '티켓 발권 완료! 도장 한 칸이 채워졌어요.' : '이 브라우저에는 저장하지 못했어요. 창을 닫기 전까지만 유지돼요.');
 if(!silent) renderConfirmed();
 }
 function renderConfirmed(){
 const m = state.movie;
 if(!m){ state.step = 3; renderWheel(); return; }
 const t = issuedToday(m);
 const stub = t ? `<div class="ticket-stub"><div class="k">MATCHING TICKET</div><div class="t">${m.title}</div><div class="d"><span>${t.savedDate}</span><span>No. ${esc(t.ticketId)}</span></div></div>` : '';
 const up = state.lvUp ? `<div class="lvup" role="status"><b>LEVEL UP! Lv.${state.lvUp.lv}</b><span>도장 10개 완성 · ${state.lvUp.name}</span></div>` : '';
 workspace.innerHTML = header(5,'선택 완료. 이제 감상할 시간!','영화를 확정했어요. 티켓을 발권하면 도장이 한 칸 채워져요.', t ? '티켓 발권 완료' : '영화 확정') +
 `<div class="content"><div class="confirm-banner"><div class="confirm-icon">${posterHTML(m)}</div><div><h4>${m.title}${foodBadge(m)}</h4><p>${m.year} · ${m.genre} · ${m.runtime}분</p><p style="margin-top:6px">야식 페어링 · ${m.food}</p></div></div>${up}${stub}<div class="actions" style="justify-content:stretch;margin-top:0"><button class="btn primary" id="issueTicket" ${t ? 'disabled' : ''}>${t ? ICON.check + '발권 완료' : ICON.ticket + '매칭 티켓 발권'}</button><button class="btn" id="bmBtn">${bmLabel(m)}</button></div><section class="confirm-ott-section"><div class="confirm-ott-title">감상 서비스</div><div class="confirm-ott-logos" id="confirmOTTLogos"><span class="cast-loading">OTT 로고 확인 중...</span></div></section><div class="actions"><button class="btn" id="relatedMovie">연관된 영화 추천</button><button class="btn" id="moreMovie">새 영화 추천하기</button></div><div class="actions" style="margin-top:8px"><button class="btn primary" id="toBook" style="flex:1">티켓북 보기 →</button></div></div>`;

 $('#issueTicket').addEventListener('click', () => issueTicket(m));
 loadConfirmOTTLogos(m);
 $('#relatedMovie').addEventListener('click', () => openRelatedMovies(m));
 $('#bmBtn').addEventListener('click', e => toggleBm(m, e.currentTarget));
 $('#moreMovie').addEventListener('click', () => { state.movie = null; state.lastMovieId = null; state.mood = null; setStep(1); });
 $('#toBook').addEventListener('click', () => { state.tab = 'tickets'; setStep(6); });
 }
 async function resolveMovieTmdbId(m){
   let id=m.tmdbId;
   if(!id && String(m.id||'').startsWith('api_')) id=String(m.id).slice(4);
   if(id)return id;
   const u=new URL('https://api.themoviedb.org/3/search/movie');u.searchParams.set('api_key',TMDB_API_KEY);u.searchParams.set('query',m.title||'');u.searchParams.set('language','ko-KR');if(m.year)u.searchParams.set('year',String(m.year));
   const r=await fetch(u);if(!r.ok)throw new Error('movie search');const d=await r.json();const hit=(d.results||[]).find(x=>!m.year||String((x.release_date||'').slice(0,4))===String(m.year))||(d.results||[])[0];return hit&&hit.id;
 }
 async function loadConfirmOTTLogos(m){
   const box=$('#confirmOTTLogos');if(!box)return;
   try{
     const id=await resolveMovieTmdbId(m);if(!id){box.innerHTML='<span class="upcoming-review-empty">제공 정보가 없어요.</span>';return;}
     const u=new URL(`https://api.themoviedb.org/3/movie/${id}/watch/providers`);u.searchParams.set('api_key',TMDB_API_KEY);const r=await fetch(u);if(!r.ok)throw new Error('providers');const d=await r.json();const kr=d.results&&d.results.KR;
     const items=[...(kr?.flatrate||[]),...(kr?.free||[]),...(kr?.ads||[]),...(kr?.rent||[]),...(kr?.buy||[])];const unique=[...new Map(items.filter(x=>x.logo_path).map(x=>[x.provider_id,x])).values()];
     if(!unique.length){box.innerHTML='<span class="upcoming-review-empty">현재 등록된 국내 OTT 제공 정보가 없어요.</span>';return;}
     box.innerHTML=unique.map(x=>`<a class="confirm-ott-logo" href="${esc(providerServiceUrl(x.provider_name,m.title))}" target="_blank" rel="noopener noreferrer" title="${esc(x.provider_name)}"><img src="https://image.tmdb.org/t/p/w92${esc(x.logo_path)}" alt="${esc(x.provider_name)}"></a>`).join('');
   }catch(e){box.innerHTML='<span class="upcoming-review-empty">OTT 정보를 불러오지 못했어요.</span>';}
 }
 async function openRelatedMovies(m){
   const root=$('#modalRoot');root.innerHTML=`<div class="modal-backdrop" id="relatedBackdrop"><section class="movie-detail-modal related-movies-modal" role="dialog" aria-modal="true" aria-label="연관된 영화 추천"><button class="ott-back" id="relatedClose">${ICON.arrowL}영화 정보로 돌아가기</button><h3>이 영화와 연관된 작품</h3><p class="related-subtitle">${esc(m.title||'선택한 영화')}를 좋아하셨다면 이 작품도 살펴보세요.</p><div id="relatedMovieList"><div class="ott-empty">비슷한 영화를 찾고 있어요…</div></div></section></div>`;
   const panel=root.querySelector('.movie-detail-modal');panel.addEventListener('click',e=>e.stopPropagation());const close=()=>root.innerHTML='';$('#relatedClose').addEventListener('click',close);$('#relatedBackdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)close();});
   const box=$('#relatedMovieList');
   try{
     const id=await resolveMovieTmdbId(m);if(!id)throw new Error('no id');const u=new URL(`https://api.themoviedb.org/3/movie/${id}/recommendations`);u.searchParams.set('api_key',TMDB_API_KEY);u.searchParams.set('language','ko-KR');u.searchParams.set('page','1');const r=await fetch(u);if(!r.ok)throw new Error('recommendations');const d=await r.json();
     const genreMap={28:'액션',12:'모험',16:'애니메이션',35:'코미디',80:'범죄',99:'다큐멘터리',18:'드라마',10751:'가족',14:'판타지',36:'역사',27:'공포',10402:'음악',9648:'미스터리',10749:'로맨스',878:'SF',53:'스릴러',10752:'전쟁',37:'서부'};
     const recs=(d.results||[]).slice(0,12).map(x=>({id:'api_'+x.id,tmdbId:x.id,title:x.title||x.original_title||'영화',year:Number((x.release_date||'').slice(0,4))||'',genre:(x.genre_ids||[]).map(g=>genreMap[g]).filter(Boolean).join(' · ')||'영화',runtime:null,moods:[],food:'',overview:x.overview||'줄거리 정보가 없습니다.',poster:x.poster_path?TMDB_IMAGE+x.poster_path:'',rating:x.vote_average>0?Number((x.vote_average/2).toFixed(1)):0}));
     recs.forEach(x=>{if(!movies.some(y=>String(y.id)===String(x.id)))movies.push(x);});
     if(!recs.length){box.innerHTML='<div class="ott-empty">아직 연관된 추천 영화가 없어요.</div>';return;}
     box.innerHTML=`<div class="related-movie-grid">${recs.map(x=>`<button type="button" class="related-movie-card" data-related-id="${esc(x.id)}"><span class="related-poster">${posterHTML(x)}</span><span class="related-name">${esc(x.title)}</span><small>${x.year||'연도 정보 없음'} · ${esc(x.genre)}</small></button>`).join('')}</div>`;
     box.querySelectorAll('[data-related-id]').forEach(btn=>btn.addEventListener('click',()=>{const next=btn.dataset.relatedId;close();openMovieDetail(next);}));
   }catch(e){box.innerHTML='<div class="ott-empty">연관된 영화를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</div>';}
 }
 const providerServiceUrl = (name, movieTitle) => {
   const n=String(name||'').toLowerCase();
   const services=[
     [/netflix/, 'https://www.netflix.com/'],
     [/disney\s*\+|disney plus/, 'https://www.disneyplus.com/'],
     [/amazon prime|prime video/, 'https://www.primevideo.com/'],
     [/watcha/, 'https://watcha.com/'],
     [/wavve/, 'https://www.wavve.com/'],
     [/tving|티빙/, 'https://www.tving.com/'],
     [/coupang play|쿠팡플레이/, 'https://www.coupangplay.com/'],
     [/apple tv/, 'https://tv.apple.com/'],
     [/u\+ mobile tv|u\+모바일tv/, 'https://www.lguplus.com/'],
     [/google play/, 'https://play.google.com/store/movies'],
     [/youtube/, 'https://www.youtube.com/movies'],
     [/naver series|시리즈온/, 'https://serieson.naver.com/'],
     [/paramount\+/, 'https://www.paramountplus.com/'],
     [/max|hbo max/, 'https://www.max.com/'],
     [/mubi/, 'https://mubi.com/']
   ];
   const hit=services.find(([re])=>re.test(n));
   return hit?hit[1]:'https://www.google.com/search?q='+encodeURIComponent(name+' '+movieTitle+' 공식 서비스');
 };
 let ottReturnMovie=null;
 async function openWatchModal(m){
 ottReturnMovie=m;
 const root=$('#modalRoot');
 root.innerHTML=`<div class="modal-backdrop" id="ottBackdrop"><section class="movie-detail-modal ott-screen" role="dialog" aria-modal="true" aria-label="감상 서비스"><button class="ott-back" id="ottBack">${ICON.arrowL}영화 정보로 돌아가기</button><div class="ott-movie"><div class="movie-detail-poster">${posterHTML(m)}</div><div><h3>${esc(m.title)}</h3><p>${m.year||'연도 정보 없음'} · 국내 OTT 제공 여부</p></div></div><h3 style="font-size:19px;margin:0 0 5px">어디에서 볼 수 있을까요?</h3><p style="font-size:11px;color:var(--muted);margin:0 0 15px">대한민국 기준 제공 정보입니다. 서비스 버튼을 누르면 해당 OTT 공식 사이트로 이동해요. 영화별 바로가기 지원 여부는 OTT마다 달라요.</p><div id="ottResults"><div class="ott-empty">OTT 제공 정보를 확인하고 있어요…</div></div><p class="review-disclaimer">제공 정보: TMDB Watch Providers · 대한민국(KR)</p></section></div>`;
 const panel=root.querySelector('.movie-detail-modal');
 panel.addEventListener('click',e=>e.stopPropagation());
 const close=()=>{root.innerHTML='';};
 $('#ottBack').addEventListener('click',close);
 $('#ottBackdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)close();});
 const results=$('#ottResults');
 try{
   let tmdbId=m.tmdbId;
   if(!tmdbId && String(m.id).startsWith('api_')) tmdbId=String(m.id).slice(4);
   if(!tmdbId){
     const u=new URL('https://api.themoviedb.org/3/search/movie');
     u.searchParams.set('api_key',TMDB_API_KEY);u.searchParams.set('query',m.title);u.searchParams.set('language','ko-KR');
     if(m.year)u.searchParams.set('year',String(m.year));
     const sr=await fetch(u);if(!sr.ok)throw new Error('검색 실패');
     const sd=await sr.json();const hit=(sd.results||[]).find(x=>!m.year||String((x.release_date||'').slice(0,4))===String(m.year))||(sd.results||[])[0];
     tmdbId=hit&&hit.id;
   }
   if(!tmdbId){results.innerHTML='<div class="ott-empty"><strong>현재 제공 정보가 없습니다.</strong><br>이 영화의 국내 OTT 제공 여부를 찾지 못했어요.</div>';return;}
   const u=new URL(`https://api.themoviedb.org/3/movie/${tmdbId}/watch/providers`);u.searchParams.set('api_key',TMDB_API_KEY);
   const pr=await fetch(u);if(!pr.ok)throw new Error('제공 정보 조회 실패');
   const pd=await pr.json(), kr=pd.results&&pd.results.KR;
   const groups=[['구독으로 감상',kr&&kr.flatrate],['무료 감상',kr&&kr.free],['광고 포함 무료',kr&&kr.ads],['대여',kr&&kr.rent],['구매',kr&&kr.buy]];
   const any=groups.some(g=>g[1]&&g[1].length);
   if(!any){results.innerHTML='<div class="ott-empty"><strong>현재 국내에서 제공 중인 OTT가 없어요.</strong><br>TMDB에 등록된 대한민국 기준 감상 서비스 정보가 없습니다.</div>';return;}
   results.innerHTML=groups.filter(g=>g[1]&&g[1].length).map(([label,items])=>`<h4 class="ott-group-title">${label}</h4><div class="ott-provider-list">${items.map(x=>`<a class="ott-provider" href="${esc(providerServiceUrl(x.provider_name,m.title))}" target="_blank" rel="noopener noreferrer">${x.logo_path?`<img src="https://image.tmdb.org/t/p/w92${esc(x.logo_path)}" alt="">`:''}<span>${esc(x.provider_name)}</span><span style="margin-left:auto;color:var(--muted)">서비스로 이동 ${ICON.arrowUR}</span></a>`).join('')}</div>`).join('');
 }catch(err){results.innerHTML='<div class="ott-empty"><strong>OTT 정보를 불러오지 못했어요.</strong><br>네트워크 연결 후 다시 시도해 주세요.</div>';}
 }

 /* 티켓북: 도장판(10칸) + 레벨 + 티켓 목록(메모 수정/삭제) + 보관 탭 */
 function stampCells(){
 const chrono = tickets().slice().reverse();
 const cur = chrono.slice(Math.floor(chrono.length / 10) * 10);
 return Array.from({length:10}, (_, i) => cur[i]
 ? `<div class="stamp filled"><span class="stamp-mark">${ICON.check}</span><strong>${esc(titleOf(cur[i]))}</strong><small>${esc(cur[i].savedDate)}</small></div>`
 : `<div class="stamp"><span class="stamp-mark">${i + 1}</span><strong>비어 있음</strong></div>`).join('');
 }
 function renderTicketbook(){
 // 로그인 상태의 티켓북 탭은 마이페이지의 통합 기록 화면을 그대로 보여준다.
 if(state.tab === 'tickets' && cineAuthSession()){
   state.activeTab = 'mypage';
   renderMyPage();
   return;
 }
 const t = tickets(), b = bookmarks().map(byId).filter(Boolean), L = lvInfo(t.length);
 let body = '';
 if(state.tab === 'tickets'){
 body = `<div class="stamp-head"><h4>발권한 티켓</h4><span>최신순</span></div>` +
 (t.length ? `<div class="tlist">${t.map(x => { const m = byId(x.movieId) || {title:'삭제된 영화', poster:''}; return `<div class="tcard"><div class="h"><div class="g">${posterHTML(m)}</div><div><div class="n">${esc(m.title||'제목 정보 없음')}${sourceBadge(m)}${foodBadge(m)}</div><div class="s">${esc(x.savedDate)} · No. ${esc(x.ticketId)}</div></div></div><div class="memo"><input type="text" id="memo-${esc(x.ticketId)}" value="${esc(x.memo || '')}" maxlength="40" placeholder="한 줄 감상 메모" aria-label="${esc(m.title)} 메모"><button class="btn" data-memo="${esc(x.ticketId)}">저장</button><button class="btn danger" data-del="${esc(x.ticketId)}">삭제</button></div>${reviewIconBtn({id:x.movieId},'','data-review-ticket')}<p class="tmsg" id="mm-${esc(x.ticketId)}"></p></div>`; }).join('')}</div>`
 : `<div class="empty-box"><strong>아직 발권한 티켓이 없어요</strong>룰렛을 돌려 첫 티켓을 만들어보세요.</div>`);
 } else {
 body = b.length ? `<div class="tlist">${b.map(m => `<div class="tcard"><div class="h"><div class="g">${posterHTML(m)}</div><div><div class="n">${m.title}${foodBadge(m)}</div><div class="s">${m.year} · ${m.genre} · ${m.runtime}분</div></div></div><div class="memo"><button class="btn primary" data-pick="${m.id}" style="flex:1">이 영화로 확정</button><button class="btn" data-unbm="${m.id}">찜 해제</button></div></div>`).join('')}</div>`
 : `<div class="empty-box"><strong>찜한 영화가 없어요</strong>영화 상세에서 ‘찜’을 눌러 모아보세요.</div>`;
 }
  workspace.innerHTML = `<div class="content cine-mypage cine-record-page">${(()=>{const u=cineAuthSession();return u?`<section class="cine-mypage-welcome"><h2>${cineEscape(u.nickname||'시네픽 회원')}님, 어서 오세요 <span aria-hidden="true">🎬</span></h2></section>`:'';})()}<div class="mypage-record-tabs" role="tablist"><button type="button" class="${state.tab==='tickets'?'active':''}" data-tab="tickets">티켓북 ${t.length}</button><button type="button" class="${state.tab==='bookmarks'?'active':''}" data-tab="bookmarks">찜 ${b.length}</button><button type="button" data-open-my-reviews>내 리뷰 ${myReviews().length}</button></div>
 <div class="lvbox"><div class="lvhead"><strong><span class="lvbadge">Lv.${L.lv}</span>${L.name}</strong><span>${L.cur} / 10</span></div><div class="cinema-progress">${Array.from({length:10},(_,i)=>`<span class="cinema-progress-segment ${i<L.cur?'filled':''}"></span>`).join('')}</div><p class="lvnote">티켓 10장마다 레벨 업 · 다음 레벨까지 ${L.next}장</p></div>
 ${state.tab==='tickets'?`<div class="stamp-head"><h4>우유부단 탈출 도장판</h4><span>총 ${t.length}장 발권</span></div><div class="stamp-grid">${stampCells()}</div>`:''}${body}${state.tab==='bookmarks'&&b.length?'<div class="actions" style="justify-content:flex-start"><button type="button" class="btn danger" id="clearBookmarks">찜 목록 초기화</button></div>':''}<div class="actions"><button class="btn primary" id="startAgain">영화 추천받기 →</button></div>${cineAuthSession()?'<button class="cine-reset-all-btn" id="cineResetAll" type="button">전체 초기화하기</button><button class="cine-logout-btn" id="recordLogout">로그아웃</button>':''}</div>`;
 workspace.querySelectorAll('[data-tab]').forEach(x => x.addEventListener('click', () => { state.tab = x.dataset.tab; state.delId = null; renderTicketbook(); }));
 workspace.querySelector('[data-open-my-reviews]')?.addEventListener('click',()=>{state.activeTab='mypage';renderMyPage();setTimeout(()=>document.getElementById('mypageReviews')?.scrollIntoView({behavior:'smooth'}),0);});
 workspace.querySelector('#recordLogout')?.addEventListener('click',()=>{const active=cineAuthSession();if(active)cineWrite(CINE_LAST_IDENTITY_KEY,{email:String(active.email||'').trim().toLowerCase(),nickname:String(active.nickname||'').trim()});cineStampMissingReviewAuthors();cineRemove(CINE_SESSION_KEY);state.activeTab='mypage';renderMyPage();});
  workspace.querySelector('#cineResetAll')?.addEventListener('click',cineOpenResetAll);
 workspace.querySelectorAll('[data-tab]').forEach(x => x.addEventListener('click', () => { state.tab = x.dataset.tab; state.delId = null; renderTicketbook(); }));
 workspace.querySelectorAll('[data-memo]').forEach(x => x.addEventListener('click', () => {
 const id = x.dataset.memo, all = tickets(), tk = all.find(y => y.ticketId === id), inp = document.getElementById('memo-' + id), msg = document.getElementById('mm-' + id);
 if(tk && inp){ tk.memo = inp.value.trim(); const ok = saveTickets(all); if(msg) msg.textContent = ok ? '메모를 저장했어요.' : '저장하지 못했어요.'; }
 }));
 workspace.querySelectorAll('[data-del]').forEach(x => x.addEventListener('click', () => {
 const id = x.dataset.del;
 if(state.delId === id){ saveTickets(tickets().filter(y => y.ticketId !== id)); state.delId = null; renderTicketbook(); showToast('티켓을 삭제했어요. 도장도 함께 줄어들어요.'); }
 else { state.delId = id; workspace.querySelectorAll('[data-del]').forEach(y => { const on = y.dataset.del === id; y.classList.toggle('on', on); y.textContent = on ? '정말 삭제' : '삭제'; }); }
 }));
 workspace.querySelectorAll('[data-unbm]').forEach(x => x.addEventListener('click', () => { saveBm(bookmarks().filter(id => id !== x.dataset.unbm)); renderTicketbook(); }));
  workspace.querySelector('#clearBookmarks')?.addEventListener('click',()=>{if(!confirm('찜한 영화를 모두 초기화할까요? 티켓북과 리뷰는 유지됩니다.'))return;saveBm([]);renderTicketbook();showToast('찜 목록을 초기화했어요.');});
 workspace.querySelectorAll('[data-pick]').forEach(x => x.addEventListener('click', () => { const pm = byId(x.dataset.pick); state.mood = state.mood || pm.moods[0]; confirmMovie(pm); }));
 workspace.querySelectorAll('[data-review-ticket]').forEach(x => x.addEventListener('click', () => openReviewEditor(x.dataset.reviewTicket, renderTicketbook)));
 $('#startAgain').addEventListener('click', () => setStep(state.mood ? 2 : 1));
 }

 function renderRecovery(type = 'all'){
 state.step = 7;
 const entries = [
 {id:'noCandidates',icon:ICON.search,title:'조건에 맞는 영화가 없어요',desc:`${state.mood || '선택한 기분'}에 맞는 후보가 없어요. 다른 기분을 골라보세요.`,button:'조건 다시 설정',action:() => setStep(1)},
 
 {id:'ott',icon:ICON.ext,title:'감상 서비스를 찾지 못했어요',desc:'서비스 앱에서 영화 제목을 직접 검색해보세요. TMDB에 등록된 대한민국 OTT 제공 여부를 확인해요.',button:'감상 서비스 선택',action:() => state.movie ? openWatchModal(state.movie) : showToast('먼저 영화를 추천받아 주세요.')},
 {id:'storage',icon:ICON.save,title:'기록을 저장하지 못했어요',desc:'브라우저 저장이 제한되어 있을 수 있어요. 이 경우에도 추천 흐름은 계속 이용할 수 있고, 창을 닫기 전까지는 기록이 유지돼요.',button:'저장 안내 보기',action:() => showToast('브라우저의 사이트 데이터 저장 설정을 확인해 주세요.')}
 ].filter(e => type === 'all' || e.id === type);
 workspace.innerHTML = header(7,'막히는 순간에도, 다음 선택은 있어요.','예상 가능한 예외 상황에서 바로 복구할 수 있도록 준비했어요.','도움말') +
 `<div class="content"><div class="recovery-list">${entries.map(e => `<article class="recovery"><div class="recovery-icon">${e.icon}</div><div><h4>${e.title}</h4><p>${e.desc}</p><button class="btn" data-recovery="${e.id}">${e.button} →</button></div></article>`).join('')}</div><div class="actions"><button class="btn" id="backToApp">${ICON.arrowL}앱으로 돌아가기</button></div></div>`;
 workspace.querySelectorAll('[data-recovery]').forEach(b => b.addEventListener('click', () => { const e = entries.find(x => x.id === b.dataset.recovery); if(e) e.action(); }));
 $('#backToApp').addEventListener('click', () => setStep(state.movie ? 4 : (state.mood ? 2 : 1)));
 updateNavigation();
 }
 function shuffleMovies(items){
   const a=[...items];
   for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
   return a;
 }
 function tmdbMovieToCard(r){
   const genreMap={28:'액션',12:'모험',16:'애니메이션',35:'코미디',80:'범죄',99:'다큐멘터리',18:'드라마',10751:'가족',14:'판타지',36:'역사',27:'공포',10402:'음악',9648:'미스터리',10749:'로맨스',878:'SF',10770:'TV 영화',53:'스릴러',10752:'전쟁',37:'서부'};
   const title=r.title||r.original_title||'제목 정보 없음';
   return {id:'api_'+r.id,title,en:(r.original_title||title).toUpperCase(),year:Number((r.release_date||'').slice(0,4))||'',runtime:null,genre:(r.genre_ids||[]).map(id=>genreMap[id]).filter(Boolean).join(' · ')||'영화',moods:['심심한','센치한'],food:foodSuggestion(title,(r.genre_ids||[]).map(id=>genreMap[id]).filter(Boolean).join(' ')),overview:r.overview||'줄거리 정보가 없습니다.',poster:r.poster_path?TMDB_IMAGE+r.poster_path:'',source:'A',tmdbId:r.id};
 }
 function enableHomeRailDrag(track){
   if(!track || track.dataset.dragReady==='1')return;
   track.dataset.dragReady='1';
   let down=false,startX=0,startScroll=0,moved=false;
   track.addEventListener('pointerdown',e=>{
     if(e.pointerType==='touch'||e.button!==0)return;
           down=true;moved=false;startX=e.clientX;startScroll=track.scrollLeft;
   });
   window.addEventListener('pointermove',e=>{
     if(!down)return;
     const dx=e.clientX-startX;
           if(Math.abs(dx)>4&&!moved){moved=true;track.classList.add('is-dragging');}
      if(moved)track.scrollLeft=startScroll-dx;
   });
   const finish=()=>{
     if(!down)return;
           down=false;track.classList.remove('is-dragging');
     if(moved){
       track.dataset.suppressClick='1';
       setTimeout(()=>{track.dataset.suppressClick='0';},0);
     }
   };
   window.addEventListener('pointerup',finish);
   window.addEventListener('pointercancel',finish);
   track.addEventListener('click',e=>{
     if(track.dataset.suppressClick==='1'){e.preventDefault();e.stopPropagation();track.dataset.suppressClick='0';}
   },true);
 }
 function bindHomeMovieCards(root){
   root.querySelectorAll('[data-home-movie]').forEach(card=>{
     const open=()=>openMovieDetail(card.dataset.homeMovie);
     card.addEventListener('click',open);
     card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
   });
 }
 async function renderHomeCollections(){
   const rankBox=$('#homeRankedMovies'), recentBox=$('#homeRecentMovies');
   if(!rankBox||!recentBox)return;
   rankBox.innerHTML='<div class="home-collection-loading">오늘의 인기 영화를 불러오는 중...</div>';
   recentBox.innerHTML='<div class="home-collection-loading">최근 개봉작을 불러오는 중...</div>';
   const fetchTMDB=async endpoint=>{
     const url=new URL(`https://api.themoviedb.org/3/${endpoint}`);
     url.searchParams.set('api_key',TMDB_API_KEY);
     url.searchParams.set('language','ko-KR');
     url.searchParams.set('region','KR');
     const res=await fetch(url.toString());if(!res.ok)throw new Error('TMDB '+res.status);
     return await res.json();
   };
   try{
     const data=await fetchTMDB('trending/movie/day');
     const popular=(data.results||[]).slice(0,10).map(tmdbMovieToCard);
     popular.forEach(m=>{if(!movies.some(x=>x.id===m.id))movies.push(m);});
     rankBox.innerHTML=popular.length?popular.map((m,i)=>`<button class="home-rank-card" type="button" data-home-movie="${esc(m.id)}" aria-label="${i+1}위 ${esc(m.title)} 영화 상세 보기"><div class="home-rank-poster">${posterHTML(m)}<span class="home-rank-number">${i+1}</span></div><div class="home-rank-title">${esc(m.title)}</div><p class="home-rank-meta">${esc(m.year||'연도 정보 없음')} · ${esc(m.genre||'영화')}</p></button>`).join(''):'<div class="home-collection-loading">인기 영화 정보가 없어요.</div>';
     bindHomeMovieCards(rankBox);enableHomeRailDrag(rankBox);
   }catch(err){
     rankBox.innerHTML='<div class="home-collection-loading">오늘의 인기 영화를 불러오지 못했어요.<br><small class="api-zone-small">이 구역은 API 호출 구역입니다</small></div>';
     console.warn('TMDB trending load failed',err);
   }
   try{
     const data=await fetchTMDB('movie/now_playing');
     const recent=(data.results||[]).slice(0,10).map(tmdbMovieToCard);
     recent.forEach(m=>{if(!movies.some(x=>x.id===m.id))movies.push(m);});
     recentBox.innerHTML=recent.length?recent.map(m=>`<button class="home-release-card" type="button" data-home-movie="${esc(m.id)}" aria-label="${esc(m.title)} 영화 상세 보기"><div class="home-release-poster">${posterHTML(m)}<span class="home-release-badge">NEW</span></div><div class="home-release-title">${esc(m.title)}</div><p class="home-release-meta">${esc(m.year||'개봉 연도')} · ${esc(m.genre||'영화')}</p></button>`).join(''):'<div class="home-collection-loading">최근 개봉작 정보가 없어요.</div>';
     bindHomeMovieCards(recentBox);enableHomeRailDrag(recentBox);
   }catch(err){
     recentBox.innerHTML='<div class="home-collection-loading">최근 개봉작을 불러오지 못했어요.<br><small class="api-zone-small">이 구역은 API 호출 구역입니다</small></div>';
     console.warn('TMDB recent releases load failed',err);
   }
 }
 let homeDeckTimer = null;
 function renderHome(){
 if(homeDeckTimer){ clearInterval(homeDeckTimer); homeDeckTimer=null; }
 const dayIndex=Math.floor((new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())-new Date(new Date().getFullYear(),0,0))/86400000);
 const recommendationPool=movies.slice(0,Math.min(8,movies.length)); // 오늘의 추천은 로컬 JSON 영화만 사용
 const initialIndex=recommendationPool.length?dayIndex%recommendationPool.length:0;
 workspace.innerHTML=`<div class="home-screen upcoming-screen">
  <div class="upcoming-heading"><div><span class="upcoming-kicker">MADE FOR YOUR MOVIE MOMENT</span><h2>오늘의 추천 영화</h2></div></div>
  <section class="upcoming-deck" aria-label="오늘의 추천 영화">
   <button class="deck-arrow deck-prev" id="deckPrev" aria-label="이전 영화">${ICON.chevL}</button><div class="deck-stage" id="upcomingDeck"></div><button class="deck-arrow deck-next" id="deckNext" aria-label="다음 영화">${ICON.chevR}</button>
  </section>
  <div class="deck-pagination" id="deckPagination"></div>
  <div class="upcoming-selected" id="upcomingSelected"></div>
  <section class="home-mood-banner">
   <div class="home-mood-banner-copy">
    <span class="home-mood-banner-kicker">YOUR MOOD, YOUR MOVIE</span>
    <h3>지금 기분에 맞는 영화</h3>
    <p>기분을 선택하고 보고 싶은 영화를 골라보세요.</p>
    <button type="button" id="moodBannerStart">영화 추천 시작하기 <span>${ICON.arrowR}</span></button>
   </div>
   <div class="home-mood-orb home-mood-orb-one"></div><div class="home-mood-orb home-mood-orb-two"></div>
  </section>
  <section class="home-collection-section cine-collection">
   <div class="home-row-heading"><div><span class="upcoming-kicker">TRENDING TODAY</span><h3>오늘 많이 본 영화</h3></div></div>
   <div class="home-collection-track cine-trending-track" id="homeRankedMovies"></div>
  </section>  <section class="home-collection-section cine-collection">
   <div class="home-row-heading"><div><span class="upcoming-kicker">NOW PLAYING</span><h3>최근 개봉작</h3></div></div>
   <div class="home-collection-track cine-release-track" id="homeRecentMovies"></div>
  </section>

 </div>`;
 let activeIndex=initialIndex;
 const deck=$('#upcomingDeck');
 function replayDeckBlur(){
   const activeCard=deck.querySelector('.upcoming-poster-card.is-current');
   const info=$('#upcomingSelected');
   [activeCard,info].filter(Boolean).forEach(el=>{
     el.style.animation='none';
     void el.offsetWidth;
     el.style.animation='';
   });
 }
 function drawDeck(){
   const current=recommendationPool[activeIndex];
   deck.innerHTML=recommendationPool.map((m,i)=>{
     let offset=i-activeIndex;
     if(offset>recommendationPool.length/2)offset-=recommendationPool.length;
     if(offset< -recommendationPool.length/2)offset+=recommendationPool.length;
     if(Math.abs(offset)>2)return '';
     return `<button class="upcoming-poster-card ${offset===0?'is-current':''}" type="button" data-deck-index="${i}" style="--deck-offset:${offset};--deck-order:${3-Math.abs(offset)}" aria-label="${esc(m.title)} 상세 보기">${posterHTML(m)}<span class="deck-card-shade"></span><span class="deck-card-number">${String(i+1).padStart(2,'0')}</span></button>`;
   }).join('');
   deck.querySelectorAll('[data-deck-index]').forEach(card=>card.addEventListener('click',()=>{
     const i=Number(card.dataset.deckIndex);
     if(i!==activeIndex){activeIndex=i;drawDeck();}else openMovieDetail(recommendationPool[i].id);
   }));
   $('#upcomingSelected').innerHTML=`<h3>${esc(current.title||'영화 제목')} ${sourceBadge(current)}</h3><div class="upcoming-meta">${esc(current.year||'개봉 연도 미정')} <span>·</span> ${esc(current.runtime?current.runtime+' min':'Feature film')}</div><div class="upcoming-tags">${(current.genre||'Movie').split('·').slice(0,3).map(x=>`<span>${esc(x.trim())}</span>`).join('')}</div><p>${esc(current.overview||'오늘 감상할 영화를 골라보세요.')}</p><button class="upcoming-detail-btn" id="upcomingDetailBtn">영화 상세 보기 <span>${ICON.arrowUR}</span></button>`;
   $('#upcomingDetailBtn').addEventListener('click',()=>openMovieDetail(current.id));
   replayDeckBlur();
   $('#deckPagination').innerHTML=recommendationPool.map((_,i)=>`<button type="button" class="${i===activeIndex?'active':''}" data-deck-dot="${i}" aria-label="${i+1}번째 영화"></button>`).join('');
   $('#deckPagination').querySelectorAll('[data-deck-dot]').forEach(dot=>dot.addEventListener('click',()=>{activeIndex=Number(dot.dataset.deckDot);drawDeck();}));
 }
 const restartDeckAutoPlay=()=>{
   if(homeDeckTimer) clearInterval(homeDeckTimer);
   if(recommendationPool.length>1){
     homeDeckTimer=setInterval(()=>{
       if(state.activeTab!=='home'||document.hidden) return;
       activeIndex=(activeIndex+1)%recommendationPool.length;
       drawDeck();
     },3000);
   }
 };
 $('#deckPrev').addEventListener('click',()=>{activeIndex=(activeIndex-1+recommendationPool.length)%recommendationPool.length;drawDeck();restartDeckAutoPlay();});
 $('#deckNext').addEventListener('click',()=>{activeIndex=(activeIndex+1)%recommendationPool.length;drawDeck();restartDeckAutoPlay();});
 drawDeck();
 restartDeckAutoPlay();
 $('#deckPagination').addEventListener('click',e=>{
   if(e.target.closest('[data-deck-dot]')) restartDeckAutoPlay();
 });
 $('#moodBannerStart').addEventListener('click',()=>{state.activeTab='recommend';state.mood=null;state.movie=null;state.candidates=[];state.maxRuntime=null;state.showWheel=false;setStep(1);});
 renderHomeCollections();
 }
 /* 내 리뷰: myReviews에 저장. 영화당 리뷰 1개(다시 쓰면 수정) */
 mem.reviews = [];
 const myReviews = () => rd('myReviews', 'reviews');
 /* 리뷰는 로그아웃 후에도 리뷰탭에 표시한다. 수정·삭제 권한은 로그인 상태와 작성자 판정에서 별도로 제한한다. */
 const viewReviews = () => myReviews();
 const saveMyReviews = v => { const prev = myReviews(); const ok = wr('myReviews', 'reviews', v); cineSheetSyncDiff(prev, v); return ok; };
 /* ===== Google Sheets 리뷰 연동 (리뷰 저장·불러오기만 추가, 기존 localStorage 저장은 그대로 유지) ===== */
 const CINE_SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbxn0a9G_RcgLB671ORhk2l_lAPElg-JOi8fcInOJDq0uNNOlQ4gWpnqNA5B5JKUNGkl/exec';
 const CINE_SHEET_META_KEY = 'sheet_sync_v1'; // 연동 보조 정보(보내지 못한 요청, 처음 작성 시각)만 따로 저장
 const CINE_SHEET_TIMEOUT = 10000;
 function cineSheetMeta(){ const m = cineRead(CINE_SHEET_META_KEY, null) || {}; return { pending: Array.isArray(m.pending) ? m.pending : [], created: m.created && typeof m.created === 'object' ? m.created : {}, guestId: m.guestId || '' }; }
 function cineSheetSaveMeta(m){ cineWrite(CINE_SHEET_META_KEY, m); }
 function cineSheetHash(str){ // 이메일을 그대로 시트에 남기지 않기 위한 짧은 식별값
   let h1 = 0x811c9dc5, h2 = 0x01000193;
   for(const ch of String(str)){ const c = ch.codePointAt(0); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 + c, 2246822519) >>> 0; }
   return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
 }
 function cineSheetUserId(){
   const u = cineAuthSession();
   if(u && u.email) return 'user_' + cineSheetHash(String(u.email).trim().toLowerCase());
   const meta = cineSheetMeta();
   if(!meta.guestId){ meta.guestId = 'guest_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); cineSheetSaveMeta(meta); }
   return meta.guestId;
 }
 function cineSheetIso(dateStr){ const m = String(dateStr || '').match(/^(\d{4})\.(\d{2})\.(\d{2})$/); return m ? new Date(+m[1], +m[2] - 1, +m[3]).toISOString() : new Date().toISOString(); }
 function cineSheetRow(r, meta){
   const id = String(r.id);
   if(!meta.created[id]) meta.created[id] = r.date && r.date !== todayStr() ? cineSheetIso(r.date) : new Date().toISOString();
   return { review_id: id, user_id: cineSheetUserId(), movie_id: String(r.movieId), movie_title: (byId(r.movieId) || {}).title || '', nickname: String(r.nickname || r.authorNickname || (cineAuthSession() || {}).nickname || (cineLastIdentity() || {}).nickname || '').trim(), rating: clampRating(r.rating), review: String(r.review || ''), created_at: meta.created[id] };
 }
 // 저장 전후 목록을 비교해서 새로 쓴 리뷰·고친 리뷰·지운 리뷰만 시트로 보낸다
 function cineSheetSyncDiff(prev, next){
   try{
     prev = Array.isArray(prev) ? prev : []; next = Array.isArray(next) ? next : [];
     const meta = cineSheetMeta();
     const before = new Map(prev.map(r => [String(r.id), r]));
     const after = new Map(next.map(r => [String(r.id), r]));
     const ops = [];
     after.forEach((r, id) => {
       const old = before.get(id);
       if(!old) ops.push({ action: 'create', review: cineSheetRow(r, meta) });
       else if(old.rating !== r.rating || old.review !== r.review || old.title !== r.title || String(old.movieId) !== String(r.movieId) || String(old.nickname||old.authorNickname||'') !== String(r.nickname||r.authorNickname||'')) ops.push({ action: 'update', review: cineSheetRow(r, meta) });
     });
     before.forEach((r, id) => { if(!after.has(id)) ops.push({ action: 'delete', review: { review_id: id, user_id: cineSheetUserId(), movie_id: String(r.movieId) } }); });
     if(!ops.length) return;
     ops.forEach(op => { meta.pending = meta.pending.filter(p => p.review.review_id !== op.review.review_id); meta.pending.push(op); }); // 같은 리뷰는 마지막 요청만 남겨 중복 저장 방지
     cineSheetSaveMeta(meta);
     cineSheetFlush();
   }catch(e){ /* 연동 실패해도 기존 저장은 이미 끝났으므로 조용히 넘어간다 */ }
 }
 async function cineSheetPost(op){
   const body = JSON.stringify(op);
   try{
     const res = await fetch(CINE_SHEET_API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, redirect: 'follow' });
     if(!res.ok) return false;
     const data = await res.json().catch(() => null);
     // 서버가 성공을 명시적으로 확인해 준 경우에만 대기 요청을 제거한다.
     return !!(data && data.success === true);
   }catch(e){
     // no-cors 응답은 성공 여부를 확인할 수 없으므로 pending을 유지해 다음 실행 때 재시도한다.
     // Apps Script는 review_id 기준 upsert로 중복 행을 방지해야 한다.
     try{ await fetch(CINE_SHEET_API_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body }); }catch(_){}
     return false;
   }
 }
 let cineSheetFlushing = false;
 async function cineSheetFlush(){
   if(cineSheetFlushing || !CINE_SHEET_API_URL) return;
   cineSheetFlushing = true;
   try{
     let meta = cineSheetMeta();
     while(meta.pending.length){
       const op = meta.pending[0];
       const ok = await cineSheetPost(op);
       meta = cineSheetMeta();
       if(!ok) break; // 네트워크 오류: 남겨 두었다가 다음 저장이나 다음 실행 때 다시 보낸다
       meta.pending = meta.pending.filter(p => p !== op && !(p.review.review_id === op.review.review_id && p.action === op.action && JSON.stringify(p.review) === JSON.stringify(op.review)));
       cineSheetSaveMeta(meta);
     }
   }catch(e){}
   finally{ cineSheetFlushing = false; }
 }
 // 응답 모양이 조금 달라도 읽을 수 있게: 배열, {reviews|data|rows|items:[...]}, 머리글이 있는 2차원 배열
 function cineSheetRows(data){
   let rows = Array.isArray(data) ? data : (data && (data.reviews || data.data || data.rows || data.items || data.values)) || [];
   // Apps Script는 reviews 배열 안에 객체 행을 반환한다. 기존 2차원 배열 응답도 호환한다.
   if(Array.isArray(rows) && rows.length && Array.isArray(rows[0])){
     const head = rows[0].map(h => String(h).trim());
     rows = rows.slice(1).map(a => Object.fromEntries(head.map((h, i) => [h, a[i]])));
   }
   return Array.isArray(rows) ? rows.filter(r => r && r.review_id != null && String(r.review_id).trim() !== '') : [];
 }
 function cineSheetDate(v){ const d = new Date(v); if(isNaN(d)) return todayStr(); return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`; }
 function cineSheetAgo(v){ const d = new Date(v); if(isNaN(d)) return '오늘'; const days = Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000)); return days ? `${days}일 전` : '오늘'; } // 커뮤니티 리뷰와 같은 'N일 전' 형식
 function cineSheetMovieId(raw){ const id = String(raw); const m = movies.find(x => String(x.id) === id); return m ? m.id : id; }
 async function cineSheetLoad(){
   if(!CINE_SHEET_API_URL) return;
   let data;
   try{
     const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
     const timer = ctrl ? setTimeout(() => ctrl.abort(), CINE_SHEET_TIMEOUT) : null;
     const res = await fetch(CINE_SHEET_API_URL + '?action=list&t=' + Date.now(), ctrl ? { signal: ctrl.signal } : {});
     if(timer) clearTimeout(timer);
     if(!res.ok) return;
     data = await res.json();
   }catch(e){ return; } // 실패하면 기존 로컬 리뷰를 그대로 쓴다
   const rows = cineSheetRows(data);
   if(!rows.length) return;
   const me = cineSheetUserId();
   const meta = cineSheetMeta();
   const pendingDel = new Set(meta.pending.filter(p => p.action === 'delete').map(p => String(p.review.review_id)));
   // 1) 내 리뷰: 이 브라우저에 없는 것만 추가 (이미 있는 리뷰는 로컬 내용을 그대로 둔다)
   const local = myReviews(); const localIds = new Set(local.map(r => String(r.id))); const localMovies = new Set(local.map(r => String(r.movieId)));
   const add = [];
   rows.filter(r => String(r.user_id) === me).forEach(r => {
     const id = String(r.review_id), movieId = cineSheetMovieId(r.movie_id);
     if(localIds.has(id) || localMovies.has(String(movieId)) || pendingDel.has(id)) return;
     add.push({ id, movieId, rating: clampRating(r.rating), title: '', review: String(r.review || ''), date: cineSheetDate(r.created_at) });
     localMovies.add(String(movieId));
     if(r.created_at && !meta.created[id]) meta.created[id] = String(r.created_at);
   });
   if(add.length){ wr('myReviews', 'reviews', [...add, ...local]); cineSheetSaveMeta(meta); }
   // 2) 다른 사용자의 리뷰: 기존 커뮤니티 리뷰 목록에 함께 보여준다
   const seen = new Set(communityReviews.map(r => r.id));
   // 이 브라우저에서 로그인한 적 있는 계정(이메일 해시 → 닉네임): 로그아웃 후 시트의 내 리뷰가 남의 리뷰로 중복 표시되거나 임의 닉네임이 붙는 것을 막는다
   const knownNick = new Map();
   try{
     cineAuthAccounts().forEach(a => { const n = String(a.nickname || '').trim(); if(a && a.email && n) knownNick.set('user_' + cineSheetHash(String(a.email).trim().toLowerCase()), n); });
     const li = cineLastIdentity(); if(li && li.email && String(li.nickname || '').trim()) knownNick.set('user_' + cineSheetHash(String(li.email).trim().toLowerCase()), String(li.nickname).trim());
   }catch(e){}
   rows.filter(r => String(r.user_id) !== me).forEach(r => {
     const id = 'sheet_' + String(r.review_id); if(seen.has(id)) return; seen.add(id);
     const movieId = cineSheetMovieId(r.movie_id), m = byId(movieId);
     const ownNick = knownNick.get(String(r.user_id));
     if(ownNick && (localIds.has(String(r.review_id)) || localMovies.has(String(movieId)))) return; // 내 리뷰는 로컬 것 하나만 (내 닉네임으로 표시)
     const shownNick = ownNick || String(r.nickname || r.nick || '').trim();
     communityReviews.push({ id, movieId, movieTitle: (m && m.title) || String(r.movie_title || ''), user: shownNick, _nick: !!shownNick, rating: clampRating(r.rating), date: cineSheetAgo(r.created_at), title: '', review: String(r.review || ''), likes: 0 });
   });
   // 지금 리뷰·마이 탭을 보고 있으면 화면만 새로 그린다 (입력 중이거나 창이 열려 있으면 다음 화면 전환 때 반영)
   try{
     const busy = document.querySelector('#modalRoot')?.children.length || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
     if(!busy && (state.activeTab === 'review' || state.activeTab === 'mypage')){ const y = window.scrollY; state.activeTab === 'review' ? renderReviewTab() : renderMyPage(); window.scrollTo(0, y); }
   }catch(e){}
 }
 setTimeout(() => { cineStampMissingReviewAuthors(); cineSheetFlush(); cineSheetLoad(); }, 0);
 /* ===== Google Sheets 리뷰 연동 끝 ===== */
 const allReviews = () => { prepareReviews(); return [
 ...viewReviews().map(r => ({...r, user:cineMyReviewName(r), mine:cineIsMyReview(r), _own:true})),
 ...communityReviews
]; };
 const norm = s => String(s).toLowerCase().replace(/\s+/g, '');
 const matchMovie = (m, q) => !q || [m?.title, m?.en, m?.genre, m?.tone, ...(Array.isArray(m?.moods)?m.moods:[])].some(v => v != null && norm(v).includes(q));
 // TMDB 인물 검색 결과의 출연작을 현재 API 목록과 대조합니다.
 const actorSearchCache=new Map();
 let actorSearchTimer=null,actorSearchSeq=0,actorMatchedIds=new Set(),actorPending=false;
 let actorMovieCards=[];
// TMDB가 한글 이름을 못 찾는 경우를 대비한 해외 배우 한글→영문 이름표 (자주 검색되는 배우 위주)
const ACTOR_ALIASES=window.CINEPICK_DATA.ACTOR_ALIASES;
function actorQueryVariants(query){
  const raw=String(query||'').trim(), tight=raw.replace(/\s+/g,'');
  const k=norm(raw), out=[raw];
  if(tight!==raw)out.push(tight);
  if(ACTOR_ALIASES[k])out.push(ACTOR_ALIASES[k]);
  else if(k.length>=3){ // 일부만 입력해도(예: '톰 크루') 이름표에서 찾기
    for(const key of Object.keys(ACTOR_ALIASES)){ if(key.startsWith(k)){ out.push(ACTOR_ALIASES[key]); break; } }
  }
  return [...new Set(out)];
}
async function fetchPeople(name,lang){
  const u=new URL('https://api.themoviedb.org/3/search/person');
  u.searchParams.set('api_key',TMDB_API_KEY);u.searchParams.set('query',name);u.searchParams.set('language',lang);u.searchParams.set('include_adult','false');
  const r=await fetch(u);if(!r.ok)return [];
  return (await r.json()).results||[];
}
async function searchActorMovieIds(query){
  if(actorSearchCache.has(query))return actorSearchCache.get(query);
  const variants=actorQueryVariants(query);
  const lists=await Promise.all(variants.map(v=>fetchPeople(v,'ko-KR').catch(()=>[])));
  const seenP=new Set(),people=[];
  lists.forEach(list=>{
    const acting=list.filter(p=>p.known_for_department==='Acting');
    (acting.length?acting:list).slice(0,3).forEach(p=>{if(!seenP.has(p.id)){seenP.add(p.id);people.push(p);}});
  });
  const top=people.slice(0,3);
  if(!top.length&&!variants.length)throw new Error('인물 검색 실패');
  const byTmdb=new Map();
  await Promise.all(top.map(async person=>{
    const cu=new URL(`https://api.themoviedb.org/3/person/${person.id}/movie_credits`);
    cu.searchParams.set('api_key',TMDB_API_KEY);cu.searchParams.set('language','ko-KR');
    try{
      const cr=await fetch(cu);if(!cr.ok)return;const d=await cr.json();
      (d.cast||[]).filter(m=>m&&m.id&&(m.title||m.original_title)).sort((x,y)=>(y.popularity||0)-(x.popularity||0)).slice(0,40)
        .forEach(m=>{if(!byTmdb.has(m.id))byTmdb.set(m.id,tmdbMovieToCard(m));});
    }catch(_){}
  }));
  const cards=[...byTmdb.values()].slice(0,80);
  actorSearchCache.set(query,cards);return cards;
}
function scheduleActorSearch(q){
  clearTimeout(actorSearchTimer);const seq=++actorSearchSeq;
  actorMatchedIds=new Set();actorMovieCards=[];actorPending=!!q;
  if(!q)return;
  actorSearchTimer=setTimeout(async()=>{
    try{
      const cards=await searchActorMovieIds(q);if(seq!==actorSearchSeq)return;
      cards.forEach(m=>{if(!movies.some(x=>x.id===m.id))movies.push(m);});
      actorMovieCards=cards;actorMatchedIds=new Set(cards.map(m=>Number(m.tmdbId)));
    }catch(_){if(seq!==actorSearchSeq)return;actorMatchedIds=new Set();actorMovieCards=[];}
    actorPending=false;if(state.activeTab==='browse')updateBrowse();
  },150);
}

function clampRating(value){ return Math.min(5, Math.max(0, Number(value) || 0)); }
const stars = n => { const rating = clampRating(n); return Array.from({length:5}, (_, i) => i < Math.round(rating) ? ICON.starOn : ICON.star).join(''); };

 function renderMovieResults(box, q){
 if(!box) return;
 if(!q){box.innerHTML='<div class="search-hint">영화 제목이나 배우 이름으로 검색해 보세요.</div>';return;}
 const token=++apiSearchToken;clearTimeout(apiSearchTimer);
 const localHit=localMovies.filter(m=>matchMovie(m,q));
 box.innerHTML='<div class="empty-box"><strong>검색 중…</strong></div>';
 apiSearchTimer=setTimeout(async()=>{
   let results=[],failed=false;
   let actorCards=[];
   const [apiRes,actorRes]=await Promise.allSettled([searchMovieAPI(q),searchActorMovieIds(q)]);
   if(apiRes.status==='fulfilled')results=apiRes.value;else failed=true;
   if(actorRes.status==='fulfilled')actorCards=actorRes.value;else if(apiRes.status!=='fulfilled')failed=true;
   if(token!==apiSearchToken||!box.isConnected)return;
   [...results,...actorCards].forEach(m=>{if(!movies.some(x=>x.id===m.id))movies.push(m);});
   const mKey=m=>norm(m.title||'')+'|'+(parseInt(m.year,10)||'');
   const lk=new Set(localHit.map(mKey)),found=localHit.slice(0,20);
   [...results,...actorCards.slice(0,30)].forEach(m=>{const k=mKey(m);if(lk.has(k))return;lk.add(k);found.push(m);});
   const mineNow=viewReviews();
   box.innerHTML=found.length?`<div class="home-section-title">검색 결과 ${found.length}편</div>${failed?'<div class="search-hint">TMDB 연결에 실패해 내장 영화만 보여드려요.</div>':''}<div class="tlist" style="margin-top:0">${found.map(m=>{const has=mineNow.some(r=>r.movieId===m.id);return `<div class="tcard"><div class="h"><div class="g">${posterHTML(m)}</div><div style="min-width:0"><div class="n">${esc(m.title)}${sourceBadge(m)}</div><div class="s">${m.year||'연도 정보 없음'} · ${esc(m.genre||'영화')} · ${m.runtime?m.runtime+'분':'상영시간 정보 없음'}</div></div></div><div class="memo">${reviewIconBtn(m,'style="flex:1;width:auto"')}<button class="btn" data-bm-search="${esc(m.id)}">${bmLabel(m)}</button></div></div>`;}).join('')}</div>`:`<div class="empty-box"><strong>검색 결과가 없어요</strong>${failed?'TMDB 연결도 실패했어요.':''}</div>`;
   box.querySelectorAll('[data-write]').forEach(b=>b.addEventListener('click',()=>openReviewEditor(b.dataset.write)));
   box.querySelectorAll('[data-bm-search]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();toggleBm(byId(b.dataset.bmSearch),e.currentTarget);}));
 },300);
}
const searchBox = id => `<div class="search-box"><span aria-hidden="true">${ICON.search}</span><input type="search" id="${id}" placeholder="영화 검색하고 리뷰 남기기 (제목·장르·기분)" value="${esc(state.q || '')}" aria-label="영화 검색" autocomplete="off"><button class="search-clear" data-clear="${id}" aria-label="검색어 지우기">${ICON.close}</button></div>`;
 function refreshSearch(){ if(state.activeTab === 'browse') updateBrowse(); else if(state.activeTab === 'home') renderMovieResults($('#homeResults'), norm(state.q || '')); }
 /* ===== 리뷰 v2: 닉네임 · 포스터 · 영화/작성자 연결 · 아래로 펼침 ===== */
const REVIEW_NICKS=window.CINEPICK_DATA.REVIEW_NICKS;
const REVIEW_TEMPLATES=window.CINEPICK_DATA.REVIEW_TEMPLATES;
const rvKey=v=>String(v||'').trim().replace(/\s+/g,'').toLowerCase();
const rvHash=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)>>>0;}return h>>>0;};
const rvAge=r=>(r.mine||r._own)?-1:(parseInt(String(r.date).replace(/\D/g,''),10)||0);
const rvLikesKey='cinepickReviewLikes';
const rvLikes=()=>{try{return cineRead(rvLikesKey,{})||{}}catch(_){return {}}};
const rvAvatar=(name,big)=>{const h=rvHash(name)%360;return `<i class="rv-av${big?' big':''}" style="background:hsl(${h} 55% 90%);color:hsl(${h} 42% 30%)">${esc(Array.from(String(name))[0]||'?')}</i>`;};
const rvCountLabel=n=>n>=100?'100+':String(n);
let rvNav=null;
function goReviewTab(nav){rvNav=nav;state.activeTab='review';render();}

function reviewIconBtn(m,extra,attr){
  // 로그아웃 상태에서는 영화 카드의 리뷰 작성/수정 버튼을 표시하지 않습니다.
  if(!cineAuthSession()) return '';
  const has=viewReviews().some(r=>r.movieId===m.id);
  const label=has?'내 리뷰 수정':'리뷰 쓰기';
  return `<button type="button" class="btn rv-icon-btn${has?' is-edit':' primary'}" ${attr||'data-write'}="${esc(m.id)}" aria-label="${label}" title="${label}" ${extra||''}>${has?ICON.eraser:ICON.pencil}</button>`;
}

/* 예시 리뷰 보충 + 시드 영화 연결 + 작성자 닉네임(같은 영화 안에서는 중복 없음) */
function prepareReviews(){
  const byTitle=new Map();
  movies.forEach(m=>{const k=rvKey(m.title);if(k&&!byTitle.has(k))byTitle.set(k,m);});
  const count=new Map();
  communityReviews.forEach(r=>{
    const k=rvKey(r.movieTitle),m=byTitle.get(k);
    if(m){r.movieId=m.id;r.movieTitle=m.title;}
    count.set(k,(count.get(k)||0)+1);
  });
  movies.forEach((m,index)=>{
    const title=String(m.title||'').trim();if(!title)return;
    const key=rvKey(title);
    for(let i=count.get(key)||0;i<3;i++){
      const t=REVIEW_TEMPLATES[i%REVIEW_TEMPLATES.length];
      communityReviews.push({id:`auto_${String(m.id).replace(/[^a-zA-Z0-9_-]/g,'_')}_${i+1}`,movieId:m.id,movieTitle:title,user:'',rating:i===2?5.0:4.5,date:`${70+index*3+i}일 전`,title:`${title} · ${t[0]}`,review:`${title}은(는) ${m.genre||'영화'}의 매력을 자연스럽게 보여준다. ${t[1]}`,likes:0});
    }
    if((count.get(key)||0)<3)count.set(key,3);
  });
  const used=new Map();
  const setOf=k=>used.get(k)||used.set(k,new Set()).get(k);
  communityReviews.forEach(r=>{if(r._nick)setOf(rvKey(r.movieTitle)).add(r.user);});
  communityReviews.forEach(r=>{
    if(r._nick)return;
    const set=setOf(rvKey(r.movieTitle));
    let n=rvHash(r.id)%REVIEW_NICKS.length,t=0;
    while(set.has(REVIEW_NICKS[n])&&t++<REVIEW_NICKS.length)n=(n+1)%REVIEW_NICKS.length;
    r.user=REVIEW_NICKS[n];r._nick=true;set.add(r.user);
  });
}
const rvAllReviews=()=>{prepareReviews();return [...viewReviews().map(r=>({...r,user:cineMyReviewName(r),mine:cineIsMyReview(r),_own:true,movieTitle:(byId(r.movieId)||{}).title})),...communityReviews];};
function rvBuildCtx(rows){
  const cnt=new Map(),sum=new Map();
  rows.forEach(r=>{cnt.set(r.movieId,(cnt.get(r.movieId)||0)+1);sum.set(r.movieId,(sum.get(r.movieId)||0)+clampRating(r.rating));});
  return {rows,cnt,likes:rvLikes(),avg:id=>cnt.get(id)?sum.get(id)/cnt.get(id):0};
}

/* 카탈로그에 없는 예시 영화(시드)의 포스터·정보를 TMDB에서 가져와 썸네일을 채웁니다 */
const RV_GENRES={28:'액션',12:'모험',16:'애니메이션',35:'코미디',80:'범죄',99:'다큐멘터리',18:'드라마',10751:'가족',14:'판타지',36:'역사',27:'공포',10402:'음악',9648:'미스터리',10749:'로맨스',878:'SF',10770:'TV 영화',53:'스릴러',10752:'전쟁',37:'서부'};
let rvPosterBusy=false;
async function ensureReviewPosters(){
  const seeds=movies.filter(m=>String(m.id).startsWith('seed_movie_')&&!m.poster);
  if(!seeds.length||rvPosterBusy)return;
  let cache={};try{cache=cineRead('cinepickSeedMetaV1',{})||{};}catch(_){}
  const apply=(m,c)=>{m.poster=c.poster;if(c.year)m.year=c.year;if(c.genre)m.genre=c.genre;if(c.overview)m.overview=c.overview;if(c.tmdbId)m.tmdbId=c.tmdbId;if(c.en)m.en=c.en;if(c.rating)m.rating=c.rating;m.food=foodSuggestion(m.title,m.genre);m.posterStatus='loaded';applyPoster(m);};
  seeds.forEach(m=>{const c=cache[m.id];if(c&&c.poster&&c.titleKey===posterTitleKey(m.title))apply(m,c);});
  const todo=seeds.filter(m=>!m.poster&&m.posterStatus!=='error'&&m.posterStatus!=='missing');
  if(!todo.length)return;
  rvPosterBusy=true;
  let i=0;
  const worker=async()=>{
    while(i<todo.length){
      const m=todo[i++];m.posterStatus='loading';
      try{
        const url=new URL('https://api.themoviedb.org/3/search/movie');
        url.searchParams.set('api_key',TMDB_API_KEY);url.searchParams.set('query',m.title);url.searchParams.set('language','ko-KR');url.searchParams.set('include_adult','false');
        const res=await fetch(url.toString());if(!res.ok)throw new Error('TMDB '+res.status);
        const data=await res.json();
        const hit=(data.results||[]).find(r=>r.poster_path&&posterNameMatches(r,[m.title]));
        if(!hit){m.posterStatus='missing';applyPoster(m);continue;}
        const c={poster:TMDB_IMAGE+hit.poster_path,titleKey:posterTitleKey(m.title),year:Number((hit.release_date||'').slice(0,4))||'',genre:(hit.genre_ids||[]).map(g=>RV_GENRES[g]).filter(Boolean).join(' · ')||m.genre,overview:hit.overview||m.overview,tmdbId:hit.id,en:(hit.original_title||m.en||m.title).toUpperCase(),rating:hit.vote_average>0?Number((hit.vote_average/2).toFixed(1)):undefined};
        apply(m,c);cache[m.id]=c;try{cineWrite('cinepickSeedMetaV1',cache);}catch(_){}
      }catch(e){m.posterStatus='error';applyPoster(m);}
    }
  };
  await Promise.all(Array.from({length:4},worker));
  rvPosterBusy=false;
}

/* 리뷰 카드: 포스터(→영화 상세) · 영화 제목(→그 영화 리뷰들) · 작성자(→후기 모음) · 카드 탭(→아래로 펼침) · 말풍선 N(→같은 영화 리뷰 주르륵) */
function rvCardHTML(r,ctx){
  const m=byId(r.movieId)||{id:r.movieId,title:r.movieTitle||'영화',poster:''};
  const title=m.title||r.movieTitle||'영화';
  const on=!!ctx.likes[r.id+'_on'],n=Number(ctx.likes[r.id]??r.likes??0);
  const total=ctx.cnt.get(r.movieId)||1;
  const rating=clampRating(r.rating);
  const info=[m.year,m.genre&&m.genre!=='영화'?m.genre:'',m.runtime?m.runtime+'분':''].filter(Boolean).join(' · ');
  const more=(info||r.mine)?`<div class="rv-more">${info?`<span class="rv-info">${esc(info)}</span>`:''}${r.mine?`<span class="rv-own"><button type="button" class="btn rv-icon-btn is-edit" data-rv-edit aria-label="내 리뷰 수정" title="내 리뷰 수정">${ICON.eraser}</button><button type="button" class="btn danger rv-del" data-rv-del>삭제</button></span>`:''}</div>`:'';
  return `<article class="rv-card${r.mine?' mine':''}" data-rv="${esc(r.id)}">
  <button type="button" class="rv-poster" aria-label="${esc(title)} 영화 정보 보기">${posterHTML(m)}</button>
  <div class="rv-main">
    <div class="rv-top">
      <button type="button" class="rv-movie" data-rv-movie aria-label="${esc(title)} 리뷰 모아보기"><span class="rv-movie-name">${esc(title)}</span><span class="rv-movie-arrow" aria-hidden="true">${ICON.chevR}</span></button>
      <span class="rv-stars" aria-label="별점 ${rating.toFixed(1)}점">${stars(rating)}<em>${rating.toFixed(1)}</em></span>
    </div>
    <div class="rv-toggle" role="button" tabindex="0" aria-expanded="false">
      ${r.title?`<h4>${esc(r.title)}</h4>`:''}
      <p class="rv-text">${esc(r.review)}</p>
    </div>
    ${more}
    <div class="rv-meta">${r.mine?'<span class="mine-badge">나</span>':`<button type="button" class="rv-author" data-rv-author="${esc(r.user)}">${rvAvatar(r.user)}${esc(r.user)}</button>`}<span>· ${esc(r.date)}</span></div>
    <div class="rv-actions">
      <button type="button" class="review-like ${on?'liked':''}" data-rv-like aria-label="좋아요">${on?ICON.heartOn:ICON.heart} <span>${n}</span></button>
      <button type="button" class="rv-count" data-rv-same aria-expanded="false" aria-label="같은 영화 리뷰 ${total}개 보기" title="같은 영화 리뷰 보기">${ICON.chat}<b>${rvCountLabel(total)}</b></button>
    </div>
  </div>
  <div class="rv-same" hidden></div>
  </article>`;
}
function rvSameHTML(r,ctx){
  const m=byId(r.movieId)||{title:r.movieTitle||'영화'};
  const list=ctx.rows.filter(x=>x.movieId===r.movieId).sort((a,b)=>rvAge(a)-rvAge(b));
  return `<div class="rv-same-head">‘${esc(m.title)}’ 리뷰 ${list.length}개</div>`+list.map(x=>`<div class="rv-mini${x.id===r.id?' cur':''}"><div class="rv-mini-top">${x.mine?'<span class="mine-badge">나</span>':`<button type="button" class="rv-author" data-rv-author="${esc(x.user)}">${rvAvatar(x.user)}${esc(x.user)}</button>`}<span class="rv-mini-date">${esc(x.date)}</span><span class="rv-stars">${stars(Number(x.rating||0))}</span></div>${x.title?`<b>${esc(x.title)}</b>`:''}<p>${esc(x.review)}</p></div>`).join('');
}
function wireReviewCards(box,h){
  box._rvH=h;
  if(box.dataset.rvWired)return;
  box.dataset.rvWired='1';
  const flip=card=>{const on=!card.classList.contains('open');card.classList.toggle('open',on);const t=card.querySelector('.rv-toggle');if(t)t.setAttribute('aria-expanded',String(on));};
  box.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.rv-toggle');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(t.closest('.rv-card'));}});
  box.addEventListener('click',e=>{
    const H=box._rvH,t=e.target,card=t.closest('.rv-card');
    if(!card)return;
    const r=H.find(card.dataset.rv);if(!r)return;
    let b;
    if((b=t.closest('[data-rv-author]'))){H.goAuthor(b.dataset.rvAuthor);return;}
    if(t.closest('.rv-poster')){openMovieDetail(r.movieId);return;}
    if(t.closest('[data-rv-movie]')){H.goMovie(r.movieId);return;}
    if((b=t.closest('[data-rv-like]'))){
      const cur=rvLikes(),id=r.id,was=!!cur[id+'_on'];
      cur[id]=Math.max(0,Number(cur[id]??r.likes??0)+(was?-1:1));cur[id+'_on']=!was;
      try{cineWrite(rvLikesKey,cur)}catch(_){}
      b.classList.toggle('liked',!was);b.innerHTML=`${!was?ICON.heartOn:ICON.heart} <span>${cur[id]}</span>`;return;
    }
    if((b=t.closest('[data-rv-same]'))){
      const panel=card.querySelector('.rv-same'),open=panel.hidden;
      if(open)panel.innerHTML=rvSameHTML(r,H.ctx());
      panel.hidden=!open;b.classList.toggle('on',open);b.setAttribute('aria-expanded',String(open));return;
    }
    if(t.closest('[data-rv-edit]')){openReviewEditor(r.movieId,H.rerender);return;}
    if((b=t.closest('[data-rv-del]'))){
      if(!b.classList.contains('on')){b.classList.add('on');b.textContent='정말 삭제';return;}
      saveMyReviews(myReviews().filter(x=>x.id!==r.id));showToast('리뷰를 삭제했어요.');H.rerender();return;
    }
    if(t.closest('.rv-toggle'))flip(card);
  });
}

function renderReviewTab(){
  prepareReviews(); ensureReviewPosters();
  let view={mode:'recent',movie:'',author:''}, sort='count';
  const stack=[];
  if(rvNav){view={mode:rvNav.mode||(rvNav.movie?'movie':'recent'),movie:rvNav.movie||'',author:rvNav.author||''};rvNav=null;}
  workspace.innerHTML=`<div class="browse-screen rv-screen">
  <div class="browse-heading"><div><h2>리뷰</h2></div></div>
  <p class="browse-subtitle" id="reviewCategoryDesc"></p>
  <div class="review-mode-buttons" role="group" aria-label="리뷰 보기 방식">
    <button type="button" class="review-mode-btn" data-mode="recent">최근</button>
    <button type="button" class="review-mode-btn" data-mode="popular">인기</button>
    <button type="button" class="review-mode-btn" data-mode="movie">영화별 리뷰</button>
  </div>
  <div id="reviewMovieSearchWrap" class="review-movie-search" hidden><input id="reviewMovieSearch" type="search" placeholder="영화 제목 검색" aria-label="영화 제목 검색"></div>
  <div id="reviewTabList"></div>
  </div>`;
  const listEl=$('#reviewTabList'),searchWrap=$('#reviewMovieSearchWrap'),searchEl=$('#reviewMovieSearch'),descEl=$('#reviewCategoryDesc');
  let rows=[],ctx=null;
  const find=id=>rows.find(x=>String(x.id)===String(id));
  const avgText=v=>v?clampRating(v).toFixed(1):'-';
  const go=next=>{stack.push({...view});view={...view,...next};paint();window.scrollTo(0,0);};
  const back=()=>{view=stack.pop()||{mode:'recent',movie:'',author:''};paint();window.scrollTo(0,0);};
  function paint(){
    rows=rvAllReviews();ctx=rvBuildCtx(rows);
    const {mode,movie,author}=view;
    workspace.querySelectorAll('[data-mode]').forEach(b=>{const on=!author&&b.dataset.mode===mode;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
    searchWrap.hidden=!(mode==='movie'&&!movie&&!author);
    const age=(a,b)=>rvAge(a)-rvAge(b);
    const lk=r=>Number(ctx.likes[r.id]??r.likes??0);
    let html='';
    if(author){
      const rs=rows.filter(r=>r.user===author).sort(age);
      const ms=[...new Set(rs.map(r=>r.movieId))].map(byId).filter(Boolean);
      const avg=rs.length?rs.reduce((t,r)=>t+clampRating(r.rating),0)/rs.length:0;
      descEl.textContent=`${author}님이 남긴 후기 모음`;
      html=`<button type="button" class="rv-back" data-rv-back>${ICON.back}이전</button>
      <section class="rv-hero">${rvAvatar(author,true)}<div><h3>${esc(author)}</h3><p>후기 ${rs.length}개 · 평균 ★ ${avgText(avg)}</p><p>본 영화 ${ms.length}편</p></div></section>
      <div class="rv-strip" aria-label="${esc(author)}님이 본 영화">${ms.map(m=>`<button type="button" data-rv-open="${esc(m.id)}" aria-label="${esc(m.title)} 영화 정보">${posterHTML(m)}</button>`).join('')}</div>
      <div class="rv-list">${rs.map(r=>rvCardHTML(r,ctx)).join('')}</div>`;
    }else if(mode==='movie'&&movie){
      const m=byId(movie);
      if(!m){view.movie='';paint();return;}
      const rs=rows.filter(r=>r.movieId===movie).sort(age);
      const meta=[m.year,m.genre&&m.genre!=='영화'?m.genre:'',m.runtime?m.runtime+'분':''].filter(Boolean).join(' · ');
      descEl.textContent=`${m.title} 리뷰 ${rs.length}개`;
      html=`<button type="button" class="rv-back" data-rv-back>${ICON.back}영화별 리뷰</button>
      <section class="rv-hero"><button type="button" class="rv-hero-poster" data-rv-open="${esc(m.id)}" aria-label="${esc(m.title)} 영화 정보 보기">${posterHTML(m)}</button><div><h3>${esc(m.title)}</h3>${meta?`<p>${esc(meta)}</p>`:''}<p>★ ${avgText(ctx.avg(m.id))} · 리뷰 ${rs.length}개</p><div class="rv-hero-actions"><button type="button" class="rv-chip" data-rv-open="${esc(m.id)}">영화 정보${ICON.chevR}</button>${reviewIconBtn(m)}</div></div></section>
      <div class="rv-list in-movie">${rs.map(r=>rvCardHTML(r,ctx)).join('')}</div>`;
    }else if(mode==='movie'){
      const q=norm(searchEl.value||'');
      const groups=new Map();
      rows.forEach(r=>{(groups.get(r.movieId)||groups.set(r.movieId,[]).get(r.movieId)).push(r);});
      const items=[...groups.entries()].map(([id,rs])=>({m:byId(id),rs})).filter(x=>x.m&&(!q||norm(x.m.title||'').includes(q)||norm(x.m.en||'').includes(q)));
      const byName=(a,b)=>String(a.m.title).localeCompare(String(b.m.title),'ko');
      items.sort(sort==='rating'?(a,b)=>ctx.avg(b.m.id)-ctx.avg(a.m.id)||byName(a,b):sort==='name'?byName:(a,b)=>b.rs.length-a.rs.length||b.rs.reduce((t,r)=>t+lk(r),0)-a.rs.reduce((t,r)=>t+lk(r),0)||byName(a,b));
      descEl.textContent='포스터를 누르면 그 영화의 리뷰만 모아서 볼 수 있어요.';
      html=`<div class="rv-sort" role="group" aria-label="정렬">${[['count','리뷰 많은 순'],['rating','평점 높은 순'],['name','가나다순']].map(([k,t])=>`<button type="button" class="rv-chip${sort===k?' on':''}" data-rv-sort="${k}">${t}</button>`).join('')}</div>`+
        (items.length?`<div class="rv-grid">${items.map(x=>`<button type="button" class="rv-tile" data-rv-tile="${esc(x.m.id)}" aria-label="${esc(x.m.title)} 리뷰 ${x.rs.length}개"><span class="rv-tile-poster">${posterHTML(x.m)}<span class="rv-tile-count">${ICON.chat}${rvCountLabel(x.rs.length)}</span></span><b>${esc(x.m.title)}</b><small>★ ${avgText(ctx.avg(x.m.id))} · 리뷰 ${x.rs.length}</small></button>`).join('')}</div>`:'<div class="empty-box"><strong>검색 결과가 없어요</strong><p>다른 영화 제목으로 검색해 보세요.</p></div>');
    }else{
      descEl.textContent=mode==='popular'?'좋아요를 많이 받은 리뷰부터 보여드립니다.':'가장 최근에 등록된 감상을 먼저 만나보세요.';
      const sorted=[...rows].sort(mode==='popular'?(a,b)=>lk(b)-lk(a)||age(a,b):age);
      html=`<div class="rv-list">${sorted.map(r=>rvCardHTML(r,ctx)).join('')}</div>`;
    }
    listEl.innerHTML=html;
  }
  wireReviewCards(listEl,{find,ctx:()=>ctx,rerender:()=>paint(),goMovie:id=>go({mode:'movie',movie:id,author:''}),goAuthor:name=>go({author:name})});
  listEl.addEventListener('click',e=>{
    const t=e.target;let b;
    if((b=t.closest('[data-rv-sort]'))){sort=b.dataset.rvSort;paint();return;}
    if((b=t.closest('[data-rv-tile]'))){go({mode:'movie',movie:b.dataset.rvTile,author:''});return;}
    if((b=t.closest('[data-rv-back]'))){back();return;}
    if((b=t.closest('[data-rv-open]'))){openMovieDetail(b.dataset.rvOpen);return;}
    if(!t.closest('.rv-card')&&(b=t.closest('[data-write]'))){openReviewEditor(b.dataset.write,()=>paint());}
  });
  workspace.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{view={mode:btn.dataset.mode,movie:'',author:''};stack.length=0;paint();}));
  searchEl.addEventListener('input',()=>paint());
  paint();
}
let browseApplied={q:'',genre:'',year:'',runtime:''};
let browseApiSearchResults=[];
let browseApiSearchSeq=0;
function renderBrowse(){
  browseApplied={q:state.q||'',genre:'',year:'',runtime:''};
  browseApiSearchResults=[];
  browseApiSearchSeq++;
  workspace.innerHTML = `<div class="browse-screen">
  <div class="browse-heading"><div><h2>영화 탐색</h2></div></div>
  <div class="browse-filter-panel">
    <div class="browse-filter-heading"><strong>영화 필터 및 검색</strong><button class="browse-reset-icon" id="resetBrowseFilters" type="button" aria-label="필터 초기화" title="필터 초기화">${svg('<path d="M20 7v5h-5"/><path d="M19 12a7.5 7.5 0 1 1-2.1-5.2L20 12"/>')}</button></div>
    <div class="browse-filters">
      <select id="browseGenre" aria-label="장르 필터"><option value="">전체 장르</option></select>
      <select id="browseYear" aria-label="개봉 연대 필터"><option value="">전체 연도</option></select>
      <select id="browseRuntime" aria-label="러닝타임 필터"><option value="">전체 러닝타임</option><option value="short">90분 이하</option><option value="mid">91~120분</option><option value="long">121분 이상</option><option value="unknown">정보 없음</option></select>
    </div>
    <div class="browse-search-row">${searchBox('browseQ')}<button class="browse-search-btn" id="browseSearchBtn" type="button">검색</button></div>
    <div class="browse-filter-summary" id="filterSummary">검색어와 장르, 개봉 연도, 러닝타임을 조합해 영화를 찾아보세요.</div>
  </div>
    <div id="movieResults"><div class="empty-box"><strong>영화 200편을 불러오는 중…</strong><p>불러오기가 끝나면 전체 영화가 먼저 표시됩니다.</p></div></div>
  </div>`;
  const input = $('#browseQ'); input.placeholder='영화 제목·배우·장르 검색';
  const applyBrowse = () => {
    browseApplied = {q:input.value.trim(), genre:$('#browseGenre').value, year:$('#browseYear').value, runtime:$('#browseRuntime').value};
    state.q = browseApplied.q;
    scheduleActorSearch(norm(browseApplied.q));
    const searchSeq=++browseApiSearchSeq;
    browseApiSearchResults=[];
    updateBrowse();
    if(browseApplied.q){
      const sum=$('#filterSummary');
      if(sum)sum.textContent='TMDB에서 영화를 검색하고 있어요…';
      searchMovieAPI(browseApplied.q).then(results=>{
        if(searchSeq!==browseApiSearchSeq || state.activeTab!=='browse')return;
        browseApiSearchResults=results;
        results.forEach(m=>{if(!movies.some(x=>x.id===m.id))movies.push(m);});
        updateBrowse();
      }).catch(err=>{
        if(searchSeq!==browseApiSearchSeq)return;
        console.warn('TMDB browse search failed',err);
        const sum=$('#filterSummary');
        if(sum)sum.textContent='TMDB 연결이 원활하지 않아요. 잠시 후 다시 검색해 주세요.';
      });
    }
    if(browseApplied.year){
      const sum=$('#filterSummary');
      if(sum)sum.textContent=`${browseApplied.year}년대 영화 최대 200편을 불러오는 중…`;
      loadApiCatalog(Number(browseApplied.year)).catch(err=>console.warn('Year catalog load failed',err));
    }
  };
  const markPending = () => { const sum=$('#filterSummary'); if(sum) sum.textContent='조건이 바뀌었어요. ‘검색’을 눌러 적용해 주세요.'; };
  $('#browseSearchBtn').addEventListener('click', applyBrowse);
  input.addEventListener('keydown', e => { if(e.key==='Enter'){ e.preventDefault(); applyBrowse(); } });
  input.addEventListener('input', markPending);
  workspace.querySelector('[data-clear]').addEventListener('click', () => { input.value=''; input.focus(); applyBrowse(); });
  ['browseGenre','browseYear','browseRuntime'].forEach(id=>$('#'+id).addEventListener('change',markPending));
  $('#resetBrowseFilters').addEventListener('click',()=>{ input.value=''; ['browseGenre','browseYear','browseRuntime'].forEach(id=>$('#'+id).value=''); applyBrowse(); });
  updateBrowse();
}
function openMovieDetail(movieId){
 const m=byId(movieId); if(!m) return;
 saveRecent([m.id,...recentMovies().filter(id=>id!==m.id)].slice(0,20));
 const root=$('#modalRoot');
 const title=esc(m.title||'제목 정보 없음');
 const year=m.year!=null&&m.year!==''?esc(m.year):'연도 정보 없음', genre=esc(m.genre||'장르 정보 없음');
 const runtime=m.runtime!=null&&m.runtime!==''?`${esc(m.runtime)}분`:'상영시간 정보 없음';
 const overview=esc(m.overview||m.description||'줄거리 정보가 없습니다.');
 const hasMyReview=viewReviews().some(r=>r.movieId===m.id);
 const loggedIn=!!cineAuthSession();
 const food=esc(String(m.food||'').trim()||foodSuggestion(m.title,m.genre));
 root.innerHTML=`<div class="modal-backdrop cine-detail-backdrop" data-detail-close><section class="movie-detail-modal cine-detail-modal" role="dialog" aria-modal="true" aria-label="${title} 영화 정보">
 <div class="upcoming-detail-poster-wrap"><div class="upcoming-detail-poster-bg" aria-hidden="true">${posterHTML(m)}</div><div class="upcoming-detail-poster">${posterHTML(m)}</div><button class="detail-x upcoming-detail-close" id="detailClose" aria-label="닫기">${ICON.close}</button><span class="upcoming-detail-label">CINEPICK FILM</span></div>
 <div class="upcoming-detail-body"><div class="upcoming-detail-heading"><div><h2 class="movie-detail-title">${title}</h2><div class="upcoming-detail-meta">${year} <span>·</span> ${runtime} <span>·</span> ${genre}</div></div><span class="upcoming-detail-rating">★ ${clampRating(m.rating||4.5).toFixed(1)}</span></div>
 <div class="upcoming-detail-tags"><span>Movie</span><span>${runtime}</span><span>${year}</span></div>
 <div class="upcoming-detail-actions"><button class="upcoming-watch-btn" id="detailConfirm">이 영화로 선택 <span>${ICON.arrowR}</span></button><button class="upcoming-round-btn${viewBookmarks().includes(m.id) ? ' is-saved' : ''}" id="detailBm" type="button" aria-label="${viewBookmarks().includes(m.id) ? '찜 해제' : '찜하기'}">${viewBookmarks().includes(m.id) ? ICON.bookmarkOn : ICON.bookmark}</button>${loggedIn?`<button class="upcoming-round-btn${hasMyReview ? ' is-edit' : ''}" id="detailWriteReview" type="button" aria-label="${hasMyReview ? '내 리뷰 수정' : '리뷰 쓰기'}" title="${hasMyReview ? '내 리뷰 수정' : '리뷰 쓰기'}">${hasMyReview ? ICON.eraser : ICON.pencil}</button>`:''}<button class="upcoming-text-btn" id="detailOTT">감상 서비스</button></div>
 <section class="rv-food" aria-label="추천 음식"><span class="rv-food-ic">${ICON.utensils}</span><div><small>이 영화와 어울리는 추천 음식</small><b>${food}</b></div></section>
<section class="upcoming-synopsis"><h3>Synopsis</h3><p id="movieSynopsisText">${overview}</p></section>
 <section class="upcoming-cast-section"><div class="upcoming-cast-heading"><h3>Cast</h3><span id="upcomingCastNote">출연진</span></div><div class="upcoming-cast-list" id="upcomingCastList"><span class="cast-loading">출연진 정보를 불러오는 중...</span></div></section>
 <section class="upcoming-linked-reviews" id="upcomingLinkedReviews"><div class="upcoming-cast-heading"><h3>리뷰</h3>${loggedIn?`<button type="button" id="detailWriteReviewText">리뷰 작성</button>`:''}</div><div id="upcomingReviewList"><span class="cast-loading">이 영화의 리뷰를 불러오는 중...</span></div><button type="button" class="upcoming-review-more" id="detailMoreReviews">리뷰 더보기 →</button></section>
 </div></section></div>`;
 const panel=root.querySelector('.movie-detail-modal');
 panel.addEventListener('click',e=>e.stopPropagation());
 root.querySelector('[data-detail-close]').addEventListener('click',e=>{if(e.target===e.currentTarget)root.innerHTML='';});
 root.querySelector('#detailClose').addEventListener('click',()=>root.innerHTML='');
 root.querySelector('#detailOTT').addEventListener('click',()=>openWatchModal(m));
 root.querySelector('#detailBm').addEventListener('click',e=>{const btn=e.currentTarget;toggleBm(m,null);const saved=viewBookmarks().includes(m.id);btn.innerHTML=saved?ICON.bookmarkOn:ICON.bookmark;btn.setAttribute('aria-label',saved?'찜 해제':'찜하기');btn.classList.toggle('is-saved',saved);});
root.querySelector('#detailWriteReview')?.addEventListener('click',()=>openReviewEditor(m.id,()=>openMovieDetail(m.id)));
 root.querySelector('#detailWriteReviewText')?.addEventListener('click',()=>openReviewEditor(m.id,()=>openMovieDetail(m.id)));
 root.querySelector('#detailMoreReviews').addEventListener('click',()=>{root.innerHTML='';goReviewTab({mode:'movie',movie:m.id});});
 loadMovieLinkedReviews(m,root);
 loadMovieSynopsis(m,root);
 root.querySelector('#detailConfirm').addEventListener('click',()=>{root.innerHTML='';state.mood=state.mood||(Array.isArray(m.moods)&&m.moods[0])||'기분 전환';confirmMovie(m);});
 loadUpcomingCast(m,root);

 }
 async function loadMovieSynopsis(movie,root){
   const box=root.querySelector('#movieSynopsisText'); if(!box)return;
   try{
     let tmdbId=movie.tmdbId;
     if(!tmdbId){
       const search=new URL('https://api.themoviedb.org/3/search/movie');
       search.searchParams.set('api_key',TMDB_API_KEY);
       search.searchParams.set('query',movie.title||movie.en||'');
       search.searchParams.set('language','ko-KR');
       search.searchParams.set('include_adult','false');
       if(movie.year)search.searchParams.set('year',String(movie.year));
       let res=await fetch(search.toString()); let data=res.ok?await res.json():{results:[]};
       let hit=(data.results||[]).find(x=>posterNameMatches(x,[movie.title,movie.en].filter(Boolean)))||(data.results||[])[0];
       if(!hit&&movie.en){search.searchParams.set('query',movie.en);search.searchParams.delete('year');res=await fetch(search.toString());data=res.ok?await res.json():{results:[]};hit=(data.results||[])[0];}
       if(!hit)return;
       tmdbId=hit.id; movie.tmdbId=tmdbId;
     }
     const detailUrl=new URL(`https://api.themoviedb.org/3/movie/${tmdbId}`);
     detailUrl.searchParams.set('api_key',TMDB_API_KEY);
     detailUrl.searchParams.set('language','ko-KR');
     let response=await fetch(detailUrl.toString());
     if(!response.ok)throw new Error('TMDB synopsis');
     let detail=await response.json();
     let synopsis=String(detail.overview||'').trim();
     // 한국어 상세 줄거리가 비어 있으면 TMDB의 영어 상세 줄거리를 추가로 확인합니다.
     if(!synopsis){
       detailUrl.searchParams.set('language','en-US');
       response=await fetch(detailUrl.toString());
       if(response.ok){detail=await response.json();synopsis=String(detail.overview||'').trim();}
     }
     if(!synopsis)return;
     if(root.querySelector('#movieSynopsisText')!==box)return;
     movie.overview=synopsis;
     box.textContent=synopsis;
     // 다음에 다시 열어도 TMDB 상세 줄거리를 사용하도록 로컬 카탈로그에도 반영합니다.
     try{if(typeof cineWrite==='function'&&typeof cineRead==='function'){const cache=cineRead('cinepickSeedMetaV1',{})||{};if(String(movie.id).startsWith('seed_movie_')&&cache[movie.id]){cache[movie.id].overview=synopsis;cineWrite('cinepickSeedMetaV1',cache);}}}catch(_){ }
   }catch(error){console.warn('TMDB synopsis load failed',error);}
 }

 function loadMovieLinkedReviews(movie,root){
   const box=root.querySelector('#upcomingReviewList'); if(!box)return;
   const key=String(movie.title||'').replace(/\s+/g,'').toLowerCase();
   const list=allReviews().filter(r=>String(r.movieId||'')===String(movie.id)||String(r.movieTitle||'').replace(/\s+/g,'').toLowerCase()===key).slice(0,3);
   if(!list.length){box.innerHTML='<div class="upcoming-review-empty">아직 등록된 리뷰가 없어요. 첫 감상을 남겨보세요.</div>';return;}
   box.innerHTML=list.map(r=>`<article class="upcoming-review-item"><div class="upcoming-review-top"><b>${esc(r.user||'시네픽 관객')}</b><span>★ ${clampRating(r.rating).toFixed(1)}</span></div>${r.title?`<strong>${esc(r.title)}</strong>`:''}<p>${esc(r.review||'')}</p></article>`).join('');
 }
 async function loadUpcomingCast(movie,root){
 const box=root.querySelector('#upcomingCastList'); if(!box)return;
 try{
   let tmdbId=movie.tmdbId;
   if(!tmdbId){
     const query=movie.title||movie.en||'';
     const search=new URL('https://api.themoviedb.org/3/search/movie');
     search.searchParams.set('api_key',TMDB_API_KEY);search.searchParams.set('query',query);
     search.searchParams.set('language','ko-KR');search.searchParams.set('include_adult','false');
     if(movie.year)search.searchParams.set('year',String(movie.year));
     let sr=await fetch(search.toString());let sd=sr.ok?await sr.json():{results:[]};
     let hit=(sd.results||[])[0];
     if(!hit&&movie.en){search.searchParams.set('query',movie.en);search.searchParams.delete('year');sr=await fetch(search.toString());sd=sr.ok?await sr.json():{results:[]};hit=(sd.results||[])[0];}
     if(!hit){box.innerHTML='<span class="cast-loading">출연진 정보를 찾을 수 없어요.</span>';return;}
     tmdbId=hit.id;movie.tmdbId=tmdbId;
   }
   const url=new URL(`https://api.themoviedb.org/3/movie/${tmdbId}/credits`);
   url.searchParams.set('api_key',TMDB_API_KEY);url.searchParams.set('language','ko-KR');
   const res=await fetch(url.toString());if(!res.ok)throw new Error('credits');
   let data=await res.json();
   if(!(data.cast||[]).length){url.searchParams.set('language','en-US');const fallback=await fetch(url.toString());if(fallback.ok)data=await fallback.json();}
   const cast=(data.cast||[]).slice(0,8);
   if(!cast.length){box.innerHTML='<span class="cast-loading">출연진 정보가 없습니다.</span>';return;}
   box.innerHTML=cast.map(person=>`<div class="upcoming-cast-person"><div class="upcoming-cast-avatar">${person.profile_path?`<img src="https://image.tmdb.org/t/p/w185${person.profile_path}" alt="">`:'<span>✦</span>'}</div><b>${esc(person.name||'배우')}</b><small>${esc(person.character||'배우')}</small></div>`).join('');
 }catch(e){box.innerHTML='<span class="cast-loading">출연진 정보를 불러오지 못했어요.</span>';}
 }
 function renderBrowseMovies(items, heading){
 const box=$('#movieResults'); if(!box) return;
 if(!items.length){box.innerHTML='<div class="empty-box"><strong>검색 결과가 없습니다</strong><p>다른 제목이나 장르로 검색해 보세요.</p></div>';return;}
 const mineNow=viewReviews();
 box.innerHTML=`<div class="home-section-title">${esc(heading)} ${items.length}편</div><div class="browse-movie-list">${items.map(m=>{
   const has=mineNow.some(r=>r.movieId===m.id);
   const title=esc(m.title||'제목 정보 없음'), year=m.year!=null&&m.year!==''?esc(m.year):'연도 정보 없음', genre=esc(m.genre||'장르 정보 없음');
   const runtime=m.runtime!=null && m.runtime!=='' ? `${esc(m.runtime)}분` : '상영시간 정보 없음';
   const overview=esc(m.overview||m.description||'줄거리 정보가 없습니다.');
   const saved=viewBookmarks().includes(m.id);
   return `<article class="browse-movie-card" aria-label="${title} 상세 정보 보기"><button class="browse-bookmark ${saved?'is-saved':''}" type="button" data-bm-search="${esc(m.id)}" aria-label="${saved?'찜 해제':'찜하기'}" aria-pressed="${saved}">${ICON.heart}</button><div class="browse-movie-poster">${posterHTML(m)}</div><div class="browse-movie-content"><h3>${title} ${sourceBadge(m)}</h3><div class="browse-movie-meta">${year} · ${genre} · ${runtime}</div><p class="browse-movie-overview">${overview}</p><div class="browse-movie-actions">${reviewIconBtn(m)}</div></div></article>`;
 }).join('')}</div>`;
 box.querySelectorAll('.browse-movie-card').forEach(card=>{
   card.tabIndex=0; card.setAttribute('role','button');
   card.addEventListener('click',e=>{if(e.target.closest('button'))return;openMovieDetail(card.querySelector('[data-write]')?.dataset.write);});
   card.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.target.closest('button')){e.preventDefault();openMovieDetail(card.querySelector('[data-write]')?.dataset.write);}});
 });
 box.querySelectorAll('[data-write]').forEach(b=>b.addEventListener('click',()=>openReviewEditor(b.dataset.write)));
 box.querySelectorAll('[data-bm-search]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();toggleBm(byId(b.dataset.bmSearch),e.currentTarget);}));
 }
 function updateBrowse(){
  if(!$('#movieResults')) return;
  const q=norm(browseApplied.q||'');
  const usingApi=apiMovies.length>0;
  const basePool=usingApi?apiMovies:localMovies;   // 기본 목록: API 200편 (API가 안 불러와지면 JSON 150편)
  const hasFilter=!!(q||browseApplied.genre||browseApplied.year||browseApplied.runtime);
  // 검색·필터: JSON(J) + API(A) + 배우 출연작을 합치고, 같은 영화(제목+연도)는 한 번만 표시
  const mKey=m=>m.tmdbId?'tmdb|'+m.tmdbId:norm(m.title||'')+'|'+(parseInt(m.year,10)||'');
  const seenKeys=new Set(),mergedPool=[];
  [...localMovies,...apiMovies,...(q?browseApiSearchResults:[]),...(q?actorMovieCards:[])].forEach(m=>{const k=mKey(m);if(seenKeys.has(k))return;seenKeys.add(k);mergedPool.push(m);});
  const allMovies=hasFilter?mergedPool:basePool;
  const genreSel=$('#browseGenre'),yearSel=$('#browseYear');
  const genreOptions=['액션','모험','애니메이션','코미디','범죄','다큐멘터리','드라마','가족','판타지','역사','공포','음악','미스터리','로맨스','SF','TV 영화','스릴러','전쟁','서부'];
  if(genreSel && genreSel.dataset.optionsReady!=='1'){
    const old=genreSel.value;
    genreSel.innerHTML='<option value="">전체 장르</option>'+genreOptions.map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join('');
    genreSel.value=old;genreSel.dataset.optionsReady='1';
  }
  if(yearSel){
    const old=yearSel.value;
    const latestYear=new Date().getFullYear();
    const latestDecade=Math.floor(latestYear/10)*10;
    const choices=Array.from({length:(latestDecade-1870)/10+1},(_,i)=>latestDecade-i*10);
    const signature=choices.join(',');
    if(yearSel.dataset.yearSignature!==signature){
      yearSel.innerHTML='<option value="">전체 연도</option>'+choices.map(y=>`<option value="${y}">${y}년대</option>`).join('');
      yearSel.dataset.yearSignature=signature;
      yearSel.value=choices.includes(parseInt(old,10))?String(parseInt(old,10)):'';
    }
  }
  const {genre,year,runtime}=browseApplied;
  // 검색어: 제목·영문제목·장르 (JSON 영화는 분위기도). API 영화의 공통 문구(분위기/톤)는 제외해 엉뚱한 전체 일치를 막습니다.
  const textMatch=m=>!q||[m.title,m.en,m.genre,...(m.source==='J'&&Array.isArray(m.moods)?m.moods:[])].some(v=>v!=null&&norm(v).includes(q));
  const found=allMovies.filter(m=>{
    if(q&&!textMatch(m)&&!(m.tmdbId&&actorMatchedIds.has(Number(m.tmdbId))))return false;
    if(genre&&!String(m.genre||'').split(/[·,]/).map(x=>x.trim()).includes(genre))return false;
    if(year){const y=parseInt(m.year,10),d=parseInt(year,10);if(!(y>=d&&y<=d+9))return false;}
    const n=Number(m.runtime);
    if(runtime==='short'&&!(n>0&&n<=90))return false;
    if(runtime==='mid'&&!(n>=91&&n<=120))return false;
    if(runtime==='long'&&!(n>=121))return false;
    if(runtime==='unknown'&&n>0)return false;
    return true;
  });
  renderBrowseMovies(found,hasFilter?'검색 결과':(usingApi?'전체 영화':'전체 영화'));
  if(apiFailed&&!usingApi&&!hasFilter){
    const rb=$('#movieResults'),lst=rb&&rb.querySelector('.browse-movie-list');
    if(lst)lst.insertAdjacentHTML('beforebegin','<div class="api-zone-mark" aria-hidden="true">이 구역은 API 호출 구역입니다</div>');
  }
  const sum=$('#filterSummary');
  const runtimePending=runtime&&allMovies.some(m=>m.source==='A'&&m.runtime==null);
  if(sum)sum.textContent=runtimePending?'러닝타임 정보를 아직 불러오는 중이에요. 잠시 후 다시 ‘검색’을 눌러 주세요.'
    :actorPending?`${found.length}편 일치 · 배우 출연작 검색 중…`
    :hasFilter?`${found.length}편의 영화가 조건에 맞아요.`
    :usingApi?`전체 영화 ${allMovies.length}편을 표시하고 있어요.`
    :`전체 영화 ${allMovies.length}편을 표시하고 있어요.`;

}
function openReviewEditor(movieId, after){
 if(!cineAuthSession()){
   const mr=document.getElementById('modalRoot'); if(mr) mr.innerHTML='';
   showToast('리뷰를 작성하려면 로그인이 필요해요.');
   state.activeTab='mypage'; state.q=''; render(); window.scrollTo(0,0);
   return;
 }
 const m = byId(movieId); if(!m) return;
 const old = myReviews().find(r => r.movieId === movieId);
 let rating = old ? clampRating(old.rating) : 0;
 let resetForDelete = false;
 const root = $('#modalRoot');
 root.innerHTML = `<div class="modal-backdrop" id="editBackdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="editTitle">${old ? `<button type="button" class="review-reset-icon" id="rvReset" aria-label="초기화" title="초기화">${ICON.refresh}</button>` : ''}<div class="review-detail-top"><div class="review-detail-poster">${posterHTML(m)}</div><div><h3 id="editTitle">${esc(m.title)}</h3><div class="review-meta">${m.year||'연도 미상'} · ${esc(m.genre||'장르 정보 없음')} · ${m.runtime!=null?m.runtime+'분':'상영시간 정보 없음'}</div></div></div>
 <div class="star-input" role="radiogroup" aria-label="별점">${[1,2,3,4,5].map(n => `<button type="button" role="radio" data-star="${n}" aria-label="${n}점">${ICON.star}</button>`).join('')}<span id="starText"></span></div>
 <input class="review-field" id="rvTitle" maxlength="30" placeholder="한 줄 제목 (선택)" value="${esc(old ? old.title || '' : '')}">
 <textarea class="review-field" id="rvBody" maxlength="300" rows="5" placeholder="어떤 밤에 보면 좋을지, 무엇이 기억에 남았는지 적어주세요.">${esc(old ? old.review : '')}</textarea>
 <div class="rv-foot"><span class="tmsg" id="rvMsg" style="color:var(--accent)"></span><span id="rvLen" class="rv-len"></span></div>
 <div class="modal-actions" style="gap:8px"><button class="btn" id="rvCancel">취소</button><button class="btn primary" id="rvSave">${old ? '수정 완료' : '리뷰 등록'}</button></div></div></div>`;
 const paint = () => { root.querySelectorAll('[data-star]').forEach(b => { const on = Number(b.dataset.star) <= rating; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(Number(b.dataset.star) === rating)); }); $('#starText').textContent = rating ? rating + '점' : '별점을 선택하세요'; };
 const body = $('#rvBody'), len = () => $('#rvLen').textContent = body.value.length + ' / 300';
 root.querySelectorAll('[data-star]').forEach(b => b.addEventListener('click', () => { rating = Number(b.dataset.star); paint(); }));
 body.addEventListener('input', len); paint(); len();
 const close = () => root.innerHTML = '';
 $('#rvCancel').addEventListener('click', close);
 if(old){ $('#rvReset').addEventListener('click', () => { rating=0; $('#rvTitle').value=''; body.value=''; resetForDelete=true; paint(); len(); $('#rvMsg').textContent='초기화했어요. 수정 완료를 누르면 리뷰가 삭제됩니다.'; }); }
 $('#editBackdrop').addEventListener('click', e => { if(e.target.id === 'editBackdrop') close(); });
 $('#rvSave').addEventListener('click', () => {
 const text = body.value.trim();
 if(resetForDelete && old){ saveMyReviews(myReviews().filter(x => x.id !== old.id)); close(); showToast('리뷰를 삭제했어요.'); if(after) after(); else refreshSearch(); return; }
 if(!rating){ $('#rvMsg').textContent = '별점을 선택해 주세요.'; return; }
 if(text.length < 5){ $('#rvMsg').textContent = '감상평을 5자 이상 적어주세요.'; body.focus(); return; }
 const session=cineAuthSession(); const r = {id: old ? old.id : 'r_' + Date.now().toString(36), movieId, rating, title: $('#rvTitle').value.trim(), review: text, date: todayStr(), nickname: String(session&&session.nickname||'').trim(), userEmail: String(session&&session.email||'').trim().toLowerCase()};
 const ok = saveMyReviews([r, ...myReviews().filter(x => x.movieId !== movieId)]);
 close();
 showToast(ok ? (old ? '리뷰를 수정했어요.' : '리뷰를 등록했어요!') : '저장하지 못했어요. 창을 닫기 전까지만 유지돼요.');
 if(after) after(); else refreshSearch();
 });
 setTimeout(() => body.focus(), 30);
 }
 function openReviewDetail(reviewId){
 const r = allReviews().find(x => String(x.id) === String(reviewId)); if(!r) return;
 const m = byId(r.movieId); const root = $('#modalRoot');
 root.innerHTML = `<div class="modal-backdrop" id="reviewBackdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="reviewModalTitle" style="position:relative"><button class="detail-x" id="closeReviewModal" aria-label="닫기" title="닫기">${ICON.close}</button><div class="review-detail-top"><div class="review-detail-poster">${posterHTML(m)}</div><div><h3 id="reviewModalTitle">${esc(m.title)} ${sourceBadge(m)}</h3><div class="review-meta">${m.year||'연도 미상'} · ${esc(m.genre||'장르 정보 없음')} · ${m.runtime!=null?m.runtime+'분':'상영시간 정보 없음'}</div><div class="review-stars">${stars(r.rating)} <span style="color:#aaa">${clampRating(r.rating).toFixed(1)} / 5.0</span></div><div class="review-meta" style="margin-top:5px">${esc(r.user)} · ${esc(r.date)}</div></div></div>${r.title ? `<h4 style="font-size:14px;margin:0 0 9px">${esc(r.title)}</h4>` : ''}<div class="review-quote">${esc(r.review)}</div><p style="margin-top:14px;line-height:1.6">${esc(m.overview)}</p><div class="modal-actions" style="gap:8px;flex-wrap:wrap">${r.mine ? '<button class="btn danger" id="delMyReview">삭제</button>' + `<button class="btn rv-icon-btn is-edit" id="editMyReview" aria-label="리뷰 수정" title="리뷰 수정">${ICON.eraser}</button>` : `<button class="btn rv-icon-btn primary" id="writeOwn" aria-label="리뷰 쓰기" title="리뷰 쓰기">${ICON.pencil}</button>`}<button class="btn primary" id="saveReviewedMovie">${bmLabel(m)}</button></div></div></div>`;
 const close = () => { root.innerHTML = ''; };
 $('#closeReviewModal').addEventListener('click', close);
 $('#reviewBackdrop').addEventListener('click', e => { if(e.target.id === 'reviewBackdrop') close(); });
 $('#saveReviewedMovie').addEventListener('click', e => toggleBm(m, e.currentTarget));
 if(r.mine){
 let armed = false;
 $('#editMyReview').addEventListener('click', () => openReviewEditor(m.id));
 $('#delMyReview').addEventListener('click', e => { if(!armed){ armed = true; e.currentTarget.textContent = '정말 삭제'; e.currentTarget.classList.add('on'); return; } saveMyReviews(myReviews().filter(x => x.id !== r.id)); close(); showToast('리뷰를 삭제했어요.'); refreshSearch(); });
 } else $('#writeOwn').addEventListener('click', () => openReviewEditor(m.id));
 }


 /* ===== 전체 초기화: CinePick 데이터만 삭제 (다른 서비스의 localStorage는 건드리지 않음) ===== */
  // 예전 버전이 접두사 없이 저장했던 CinePick 전용 키 (cineRead가 되살릴 수 있어 함께 삭제)
  const CINE_LEGACY_KEYS=['savedTickets','bookmarkedIds','recentMovieIds','myReviews','sheet_sync_v1'];
  function cineClearAllData(){
    const keys=[];
    // 초기화 시 영화 기록 데이터만 지우고 계정과 로그인 세션은 유지합니다.
    try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&/^cinepick/i.test(k)&&k!==CINE_AUTH_KEY&&k!==CINE_SESSION_KEY) keys.push(k); } }catch(e){}
    keys.concat(CINE_LEGACY_KEYS).forEach(k=>{ if(k===CINE_AUTH_KEY||k===CINE_SESSION_KEY) return; try{localStorage.removeItem(k);}catch(e){} });
    // 메모리에 남은 임시 데이터도 비워야 초기화 직후 화면에 이전 기록이 남지 않습니다.
    try{ mem.tickets=[]; mem.bm=[]; mem.reviews=[]; }catch(e){}
    try{ state.tab='tickets'; state.mood=null; state.movie=null; state.candidates=[]; }catch(e){}
  }
  function cineOpenResetAll(){
    const root=$('#modalRoot'); if(!root) return;
    root.innerHTML=`<div class="modal-backdrop" id="resetAllBackdrop"><div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="resetAllTitle" aria-describedby="resetAllDesc"><h3 id="resetAllTitle">전체 초기화하기</h3><p id="resetAllDesc">CinePick에 저장된 모든 데이터가 삭제됩니다. 정말 초기화하시겠습니까?</p><div class="modal-actions" style="gap:8px"><button type="button" class="btn" id="resetAllCancel">취소</button><button type="button" class="btn danger" id="resetAllConfirm">초기화</button></div></div></div>`;
    const close=()=>{ root.innerHTML=''; document.removeEventListener('keydown',onKey); };
    const onKey=e=>{ if(e.key==='Escape') close(); };
    document.addEventListener('keydown',onKey);
    $('#resetAllCancel').addEventListener('click',close);
    $('#resetAllBackdrop').addEventListener('click',e=>{ if(e.target.id==='resetAllBackdrop') close(); });
    $('#resetAllConfirm').addEventListener('click',()=>{ cineClearAllData(); close(); state.activeTab='mypage'; state.q=''; renderMyPage(); updateAppTabs(); showToast('CinePick 데이터를 초기화했어요.'); });
    setTimeout(()=>$('#resetAllCancel')?.focus(),30);
  }
  const CINE_AUTH_KEY='cinepick_demo_accounts_v1';
 const CINE_SESSION_KEY='cinepick_demo_session_v1';
 function cineEscape(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 const CINE_LAST_IDENTITY_KEY='cinepick_last_review_identity_v1';
 function cineAuthAccounts(){ try{return cineRead(CINE_AUTH_KEY,[])}catch(e){return []} }
 function cineAuthSession(){ try{return cineRead(CINE_SESSION_KEY,null)}catch(e){return null} }
 function cineLastIdentity(){ try{return cineRead(CINE_LAST_IDENTITY_KEY,null)||null}catch(e){return null} }
 function cineAuthSetSession(user){const identity={email:String(user.email||'').trim().toLowerCase(),nickname:String(user.nickname||'').trim()};cineWrite(CINE_SESSION_KEY,identity);cineWrite(CINE_LAST_IDENTITY_KEY,identity);}
 function cineIsMyReview(r){
   try{
     const s=cineAuthSession(); if(!s) return false;
     const e=String(r.userEmail||r.email||'').trim().toLowerCase();
     return !e||e===String(s.email||'').trim().toLowerCase();
   }catch(err){return false}
 }
 function cineMyReviewName(r){
   if(cineIsMyReview(r)) return '나';
   const clean=v=>String(v||'').trim();
   const saved=clean(r.nickname||r.authorNickname); if(saved) return saved;
   try{
     const e=clean(r.userEmail||r.email).toLowerCase();
     const accounts=cineAuthAccounts();
     const acc=e?accounts.find(a=>clean(a.email).toLowerCase()===e):null;
     if(acc&&clean(acc.nickname)) return clean(acc.nickname);
     const last=cineLastIdentity();
     if(last&&clean(last.nickname)) return clean(last.nickname);
     const any=accounts.find(a=>clean(a.nickname));
     if(any) return clean(any.nickname);
   }catch(err){}
   return '나';
 }
  function cineStampMissingReviewAuthors(){
   try{
     const active=cineAuthSession(),last=cineLastIdentity();
     const identity=active&&active.nickname?active:(last&&last.nickname?last:null);
     if(!identity||!identity.nickname)return;
     const email=String(identity.email||'').trim().toLowerCase(),nick=String(identity.nickname||'').trim();
     const list=myReviews(); let changed=false;
     const stamped=list.map(r=>{if(String(r.nickname||r.authorNickname||'').trim())return r;changed=true;return {...r,nickname:nick,userEmail:String(r.userEmail||r.email||email).trim().toLowerCase()};});
     if(changed)wr('myReviews','reviews',stamped);
   }catch(e){}
 }
 async function cinePasswordDigest(password,salt){
   const data=new TextEncoder().encode(salt+':'+password);
   if(window.crypto && crypto.subtle){const hash=await crypto.subtle.digest('SHA-256',data);return Array.from(new Uint8Array(hash)).map(x=>x.toString(16).padStart(2,'0')).join('');}
   // Local-file fallback for prototype preview only.
   let h=216e7; for(const c of (salt+':'+password)) h=Math.imul(h^c.charCodeAt(0),16777619);
   return 'demo-'+(h>>>0).toString(16);
 }
 function openRecentMoviesModal(){
  const ids=recentMovies();
  const movies=ids.map(id=>byId(id)).filter(Boolean);
  const old=document.getElementById('recentMoviesModal'); if(old)old.remove();
  const overlay=document.createElement('div'); overlay.id='recentMoviesModal'; overlay.className='recent-movies-modal-backdrop';
  overlay.innerHTML=`<section class="recent-movies-modal" role="dialog" aria-modal="true" aria-label="최근 본 영화">
    <header class="recent-movies-modal-head"><div><h3>최근 본 영화</h3><span>${movies.length}편</span></div><button type="button" class="recent-movies-modal-close" aria-label="닫기">${ICON.close}</button></header>
    <div class="recent-movies-modal-grid">${movies.length?movies.map(m=>`<button type="button" class="recent-movies-modal-poster" data-modal-recent-open="${esc(m.id)}" aria-label="${esc(m.title||'영화')} 상세 보기">${posterHTML(m)}</button>`).join(''):'<p class="empty-box">최근 본 영화가 없어요.</p>'}</div>
  </section>`;
  document.body.appendChild(overlay);
  const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  overlay.querySelector('.recent-movies-modal-close').addEventListener('click',close);
  overlay.querySelectorAll('[data-modal-recent-open]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.modalRecentOpen;close();openMovieDetail(id);}));
  document.addEventListener('keydown',onKey);
}

 function renderMyPage(){
   const t=tickets(), b=bookmarks(), L=lvInfo(t.length), user=cineAuthSession();
   if(user){
     const mine=myReviews().slice();
     const reviewCards=mine.length?mine.map(r=>{const m=byId(r.movieId)||{title:'삭제된 영화',poster:''};return `<article class="mypage-review-card"><div class="mypage-review-poster">${posterHTML(m)}</div><div class="mypage-review-copy"><h4>${cineEscape(m.title||'영화')}</h4><div class="review-stars">${stars(r.rating)} <span>${clampRating(r.rating).toFixed(1)}</span></div>${r.title?`<strong class="mypage-review-title">${cineEscape(r.title)}</strong>`:''}<p>${cineEscape(r.review)}</p><div class="mypage-review-actions"><span>${cineEscape(r.date||'')}</span><button type="button" class="btn" data-mypage-edit="${cineEscape(r.movieId)}">수정</button><button type="button" class="btn danger" data-mypage-delete="${cineEscape(r.id)}">삭제</button></div></div></article>`;}).join(''):'<div class="empty-box"><strong>아직 작성한 리뷰가 없어요</strong>영화를 감상하고 첫 리뷰를 남겨보세요.</div>';
     workspace.innerHTML=`<div class="content cine-mypage">
       <section class="cine-mypage-welcome"><h2>${cineEscape(user.nickname||'시네픽 회원')}님, 어서 오세요 <span aria-hidden="true">🎬</span></h2></section>
       <div class="mypage-record-tabs" role="tablist"><button type="button" class="${'active'}" data-mypage-tab="tickets">티켓북 ${t.length}</button><button type="button" data-mypage-tab="bookmarks">찜 ${b.length}</button><button type="button" data-mypage-tab="reviews">내 리뷰 ${mine.length}</button></div>
       <section class="mypage-level-section"><div class="lvbox"><div class="lvhead"><strong><span class="lvbadge">Lv.${L.lv}</span>${L.name}</strong><span>${L.cur} / 10</span></div><div class="cinema-progress" role="progressbar" aria-label="다음 레벨까지 티켓 수" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${L.cur}">${Array.from({length:10},(_,i)=>`<span class="cinema-progress-segment ${i<L.cur?'filled':''}"></span>`).join('')}</div><p class="lvnote">티켓 10장마다 레벨 업 · 다음 레벨까지 ${L.next}장</p></div></section>
       <section class="mypage-stamp-section"><div class="stamp-head"><h4>우유부단 탈출 도장판</h4><span>총 ${t.length}장 발권</span></div><div class="stamp-grid">${stampCells()}</div></section>
       <section class="recent-view-section" style="margin-top:24px"><div class="stamp-head recent-view-toggle-head"><button type="button" class="recent-view-toggle" data-recent-toggle aria-expanded="false"><h4>최근 본 영화</h4><span>${recentMovies().length}편　⌄</span></button></div>${recentMovies().length?`<div class="recent-poster-rail">${recentMovies().map(id=>{const m=byId(id);return m?`<button type="button" class="recent-poster-item" data-recent-open="${esc(m.id)}" aria-label="${esc(m.title||'영화')} 상세 보기" title="${esc(m.title||'영화')}">${posterHTML(m)}</button>`:''}).filter(Boolean).join('')}</div>`:'<div class="empty-box">영화 상세를 열면 최근 본 영화가 기록돼요.</div>'}</section>
       <section class="mypage-reviews-section" id="mypageReviews"><div class="stamp-head"><h4>내 리뷰</h4><span>${mine.length}개</span></div><div class="mypage-review-list">${reviewCards}</div></section>
       <button class="btn full" id="profileReset" style="margin-top:22px">영화 추천 처음부터 시작</button><button class="cine-reset-all-btn" id="cineResetAll" type="button">전체 초기화하기</button><button class="cine-logout-btn" id="cineLogout">로그아웃</button></div>`;
     $('#profileReset').addEventListener('click',()=>{state.mood=null;state.movie=null;state.activeTab='recommend';setStep(1);});
     workspace.querySelectorAll('[data-mypage-tab]').forEach(btn=>btn.addEventListener('click',()=>{const tab=btn.dataset.mypageTab;if(tab==='tickets'||tab==='bookmarks'){state.activeTab='recommend';state.step=6;state.tab=tab;render();}else{$('#mypageReviews').scrollIntoView({behavior:'smooth',block:'start'});}}));
     workspace.querySelectorAll('[data-mypage-edit]').forEach(btn=>btn.addEventListener('click',()=>openReviewEditor(btn.dataset.mypageEdit,renderMyPage)));
     workspace.querySelectorAll('[data-mypage-delete]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.mypageDelete;if(!confirm('이 리뷰를 삭제할까요?'))return;saveMyReviews(myReviews().filter(r=>String(r.id)!==String(id)));renderMyPage();showToast('리뷰를 삭제했어요.');}));
     workspace.querySelectorAll('[data-recent-open]').forEach(btn=>btn.addEventListener('click',()=>openMovieDetail(btn.dataset.recentOpen)));
     workspace.querySelectorAll('[data-recent-toggle]').forEach(btn=>btn.addEventListener('click',()=>openRecentMoviesModal()));
     $('#cineLogout').addEventListener('click',()=>{const active=cineAuthSession();if(active){cineWrite(CINE_LAST_IDENTITY_KEY,{email:String(active.email||'').trim().toLowerCase(),nickname:String(active.nickname||'').trim()});}cineStampMissingReviewAuthors();cineRemove(CINE_SESSION_KEY);renderMyPage();});
      $('#cineResetAll').addEventListener('click',cineOpenResetAll);
     return;
   }
   if(!user){
     workspace.innerHTML=`<div class="content cine-auth-page">
       <div class="cine-auth-hero"><h3>로그인 후 이용해주세요.</h3><p>마이페이지와 영화 선택 기능은<br>로그인한 회원만 이용할 수 있어요.</p></div>
       <div class="cine-login-required-notice" role="status"><strong>로그인이 필요합니다</strong><span>계정이 없다면 회원가입 후 이용해주세요.</span></div>
       <div class="cine-auth-card">
         <div class="cine-auth-tabs"><button type="button" class="active" id="cineLoginTab">로그인</button><button type="button" id="cineSignupTab">회원가입</button></div>
         <form id="cineAuthForm" class="cine-auth-form">
           <div id="cineNicknameField" hidden><label for="cineNickname">닉네임</label><input id="cineNickname" type="text" maxlength="20" placeholder="사용할 닉네임" autocomplete="nickname"></div>
           <div><label for="cineEmail">이메일</label><input id="cineEmail" type="email" placeholder="이메일 주소를 입력해 주세요" autocomplete="email" required></div>
           <div><label for="cinePassword">비밀번호</label><input id="cinePassword" type="password" placeholder="비밀번호를 입력해 주세요" minlength="6" autocomplete="current-password" required></div>
           <p class="cine-auth-error" id="cineAuthError" aria-live="polite"></p>
           <button class="cine-auth-submit" type="submit" id="cineAuthSubmit">로그인</button>
         </form>
         <p class="cine-auth-switch" id="cineAuthSwitch">아직 계정이 없으신가요? <button type="button" id="cineSwitchSignup">회원가입</button></p>
       </div>
       <p class="cine-auth-footnote">영화 둘러보기와 검색은 로그인 없이 이용할 수 있어요.</p>
     </div>`;
     let mode='login';
     const loginTab=$('#cineLoginTab'), signupTab=$('#cineSignupTab'), nicknameField=$('#cineNicknameField'), form=$('#cineAuthForm');
     function setMode(next){
       mode=next; const signup=mode==='signup';
       loginTab.classList.toggle('active',!signup); signupTab.classList.toggle('active',signup);
       nicknameField.hidden=!signup;
       $('#cineAuthSubmit').textContent=signup?'회원가입':'로그인';
       $('#cinePassword').autocomplete=signup?'new-password':'current-password';
       $('#cineAuthSwitch').innerHTML=signup?'이미 계정이 있으신가요? <button type="button" id="cineSwitchLogin">로그인</button>':'아직 계정이 없으신가요? <button type="button" id="cineSwitchSignup">회원가입</button>';
       const switchBtn=signup?$('#cineSwitchLogin'):$('#cineSwitchSignup');
       switchBtn.addEventListener('click',()=>setMode(signup?'login':'signup'));
       $('#cineAuthError').textContent='';
     }
     loginTab.addEventListener('click',()=>setMode('login'));
     signupTab.addEventListener('click',()=>setMode('signup'));
     $('#cineSwitchSignup').addEventListener('click',()=>setMode('signup'));
     form.addEventListener('submit',async e=>{
       e.preventDefault();
       const email=$('#cineEmail').value.trim().toLowerCase(), password=$('#cinePassword').value;
       const accounts=cineAuthAccounts(), error=$('#cineAuthError'), submit=$('#cineAuthSubmit');
       error.textContent=''; submit.disabled=true; submit.textContent='처리 중...';
       try{
         if(mode==='signup'){
           const nickname=$('#cineNickname').value.trim();
           if(!nickname){error.textContent='닉네임을 입력해 주세요.';return;}
           if(accounts.some(a=>a.email===email)){error.textContent='이미 가입된 이메일입니다. 로그인해 주세요.';return;}
           const salt=Array.from(crypto.getRandomValues(new Uint8Array(16))).map(x=>x.toString(16).padStart(2,'0')).join('');
           const passwordHash=await cinePasswordDigest(password,salt);
           const account={email,nickname,salt,passwordHash,createdAt:Date.now()};
           accounts.push(account); cineWrite(CINE_AUTH_KEY,accounts); cineAuthSetSession(account);
         }else{
           const account=accounts.find(a=>a.email===email);
           if(!account){error.textContent='가입된 계정을 찾을 수 없습니다.';return;}
           const digest=await cinePasswordDigest(password,account.salt);
           if(digest!==account.passwordHash){error.textContent='이메일 또는 비밀번호를 확인해 주세요.';return;}
           cineAuthSetSession(account);
         }
         state.activeTab='mypage'; state.q=''; render(); window.scrollTo(0,0);
       }catch(err){error.textContent='처리 중 오류가 발생했습니다. 다시 시도해 주세요.';}
       finally{submit.disabled=false;submit.textContent=mode==='signup'?'회원가입':'로그인';}
     });
     return;
   }
   workspace.innerHTML = `<div class="content">
    <h3 style="font-size:25px;letter-spacing:-.05em;margin:5px 0 18px">마이페이지</h3>
    <div class="profile-summary"><div class="profile-avatar">${ICON.user}</div><div><h4>${cineEscape(user.nickname||'시네픽 회원')}</h4><p>${cineEscape(user.email||'')} · 반가워요!</p></div></div>
    <div class="home-section-title">시네마 기록</div>
    <div class="lvbox"><div class="lvhead"><strong><span class="lvbadge">Lv.${L.lv}</span>${L.name}</strong><span>${L.cur} / 10</span></div><div class="cinema-progress" role="progressbar" aria-label="다음 레벨 영화 기록" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${L.cur}">${Array.from({length:10},(_,i)=>`<span class="cinema-progress-segment ${i<L.cur?'filled':''}"></span>`).join('')}</div><p class="lvnote">영화 한 편을 기록할 때마다 한 칸씩 채워져요 · 다음 레벨까지 ${L.next}개</p></div>
    <div class="home-section-title">나의 영화</div><div class="home-shortcuts"><button class="home-shortcut" id="myTickets"><strong>나의 티켓북</strong><small>발권한 영화 ${t.length}편 보기 →</small></button><button class="home-shortcut" id="mySaved"><strong>찜한 영화</strong><small>저장한 영화 ${b.length}편 보기 →</small></button></div>
    <section class="recent-view-section" style="margin-top:18px"><div class="stamp-head"><h4>최근 본 영화</h4><span>${recentMovies().length}편</span></div>${recentMovies().map(id=>{const m=byId(id);return m?`<button type="button" class="movie-review-title-btn" data-recent-open="${esc(m.id)}"><span>${esc(m.title||'영화')}</span><span class="mv-more">상세 보기${ICON.chevR}</span></button>`:''}).filter(Boolean).join('')||'<div class="empty-box">영화 상세를 열면 최근 본 영화가 기록돼요.</div>'}</section><div class="profile-row"><span>서비스 안내</span><span>시네픽 프로토타입</span></div>
    <div class="profile-row"><span>저장 방식</span><span>이 브라우저에 저장</span></div>
    <button class="cine-logout-btn" id="cineLogout">로그아웃</button>
    <button class="btn full" id="profileReset" style="margin-top:12px">영화 추천 처음부터 시작</button>
   </div>`;
   $('#profileReset').addEventListener('click', () => { state.mood=null; state.movie=null; state.activeTab='recommend'; setStep(1); });
   $('#myTickets').addEventListener('click', () => { state.activeTab='recommend'; state.step=6; state.tab='tickets'; render(); });
   $('#mySaved').addEventListener('click', () => { state.activeTab='recommend'; state.step=6; state.tab='bookmarks'; render(); });
   $('#cineLogout').addEventListener('click',()=>{cineRemove(CINE_SESSION_KEY);renderMyPage();});
 }
 function updateAppTabs(){
 document.querySelectorAll('.app-tab').forEach(b=>{
 const tab=b.dataset.appTab;
 const active=tab===state.activeTab;
 b.classList.toggle('active',active);
 if(active) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
 });
 }
 function render(){
 if(state.activeTab!=='home' && homeDeckTimer){ clearInterval(homeDeckTimer); homeDeckTimer=null; }
 clearInterval(decideTimer); decideTimer = null;
 if(state.spinning && state.step !== 3){ clearTimeout(spinTimeout); state.spinning = false; }
 updateNavigation(); updateAppTabs();
 if(state.activeTab==='home') renderHome();
 else if(state.activeTab==='browse') renderBrowse();
 else if(state.activeTab==='review') renderReviewTab();
 else if(state.activeTab==='mypage') renderMyPage();
 else ({1:renderMood,2:renderDuration,3:renderWheel,4:renderResult,5:renderConfirmed,6:renderTicketbook,7:() => renderRecovery('all')})[state.step]();
 updateAppTabs();
 window.scrollTo(0, 0);
 }
 document.getElementById('homeLogo').addEventListener('click',(event)=>{
   event.preventDefault();
   state.activeTab='home';
   state.q='';
   state.spinning=false;
   const modalRoot=document.getElementById('modalRoot');if(modalRoot)modalRoot.innerHTML='';
   renderHome();
   updateAppTabs();
   window.scrollTo(0,0);
 });
 document.getElementById('headerLoginButton').addEventListener('click', () => {
   state.activeTab='browse'; state.q=''; render(); window.scrollTo(0,0); setTimeout(()=>document.getElementById('browseQ')?.focus(),80);
 });
 // 하단 탭은 항상 공통 render() 경로를 통해 화면 전체를 전환합니다.
 // 둘러보기를 누르면 커뮤니티 리뷰 목록을 즉시 렌더링합니다.
 document.querySelectorAll('[data-app-tab]').forEach(b=>b.addEventListener('click',()=>{
 const tab=b.dataset.appTab;
 state.activeTab=tab;

 if(tab==='recommend') { if(state.step===6 || state.step===7) state.step=1; if(!state.mood) state.step=1; }
 render();
 }));
 function updateNavigation(){
 document.querySelectorAll('.step-link').forEach(b => {
 const s = Number(b.dataset.step);
 b.classList.toggle('active', s === state.step);
 b.classList.toggle('done', state.step <= 5 && s < state.step);
 if(s === state.step) b.setAttribute('aria-current','step'); else b.removeAttribute('aria-current');
 });
 }
 document.querySelectorAll('.step-link').forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.step))));
  loadPosterCache();
 render();
 loadApiCatalog().catch(err=>{
   const status=document.getElementById('datasetStatus');
   if(status) status.textContent='이 구역은 API 호출 구역입니다';
   apiFailed=true;
   if(state.activeTab==='browse'&&typeof updateBrowse==='function')updateBrowse();
   console.warn('TMDB catalog load failed',err);
 });

 loadTMDBPosters();
})();
