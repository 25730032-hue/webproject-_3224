/* 시네픽 공통 브라우저 저장소(localStorage) 함수: 이름 앞에 cinepick_ 를 붙이고, 안전하게 JSON 읽기/쓰기 */
window.cineStorageKey=function(key){const k=String(key);return k.startsWith('cinepick_')?k:'cinepick_'+k;};
window.cineRead=function(key,fallback=null){try{const namespaced=cineStorageKey(key);let raw=localStorage.getItem(namespaced);if(raw===null){raw=localStorage.getItem(String(key));if(raw!==null){localStorage.setItem(namespaced,raw);}}return raw===null?fallback:JSON.parse(raw);}catch(e){try{localStorage.removeItem(cineStorageKey(key));}catch(_){}return fallback;}};
window.cineWrite=function(key,value){try{localStorage.setItem(cineStorageKey(key),JSON.stringify(value));return true;}catch(e){return false;}};
window.cineRemove=function(key){try{localStorage.removeItem(cineStorageKey(key));return true;}catch(e){return false;}};
