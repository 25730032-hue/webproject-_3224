/* CinePick 공통 LocalStorage: 서비스 접두사, 안전한 JSON 읽기/쓰기 (가장 먼저 불러와야 합니다) */
window.cineStorageKey=function(key){const k=String(key);return k.startsWith('cinepick_')?k:'cinepick_'+k;};
window.cineRead=function(key,fallback=null){try{const namespaced=cineStorageKey(key);let raw=localStorage.getItem(namespaced);if(raw===null){raw=localStorage.getItem(String(key));if(raw!==null){localStorage.setItem(namespaced,raw);}}return raw===null?fallback:JSON.parse(raw);}catch(e){try{localStorage.removeItem(cineStorageKey(key));}catch(_){}return fallback;}};
window.cineWrite=function(key,value){try{localStorage.setItem(cineStorageKey(key),JSON.stringify(value));return true;}catch(e){return false;}};
window.cineRemove=function(key){try{localStorage.removeItem(cineStorageKey(key));return true;}catch(e){return false;}};
