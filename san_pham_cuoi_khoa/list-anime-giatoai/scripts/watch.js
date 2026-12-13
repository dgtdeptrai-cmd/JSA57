const LA = window.ListAnime;
// Tải mùa và tập từ TMDB, đồng thời lưu tiến độ vào hồ sơ hiện tại.
const params = new URLSearchParams(location.search), id = params.get("id");
const seasonSelect = document.querySelector("#season-select"), episodeList = document.querySelector("#episode-list"), player = document.querySelector("#player");
let anime = null, selectedEpisode = Number(params.get("e") || params.get("ep") || 1), comments = [];
const commentsKey = () => `anime_comments_${id}`;
function drawComments() {
  // Bình luận/điểm sao được lưu cục bộ theo ID anime.
  comments = LA.store.get(commentsKey(), []);
  const average = comments.length ? comments.reduce((sum, item) => sum + Number(item.rating || 0), 0) / comments.length : 0;
  document.querySelector("#rating-summary").textContent = comments.length ? `Đánh giá cộng đồng: ${average.toFixed(1)} / 5 · ${comments.length} lượt` : "Chia sẻ cảm nhận của bạn về Anime này.";
  document.querySelector("#comments-list").innerHTML = comments.length ? comments.map(comment=>`<article class="comment"><strong>${LA.escapeHtml(comment.username)}</strong><span class="comment-stars">${"★".repeat(comment.rating)}${"☆".repeat(5-comment.rating)}</span><small class="muted"> · ${new Date(comment.createdAt).toLocaleString("vi-VN")}</small><p>${LA.escapeHtml(comment.content)}</p></article>`).join("") : '<p class="muted">Chưa có bình luận. Hãy là người đầu tiên chia sẻ!</p>';
}
function playEpisode(seasonNumber, episodeNumber) {
  // Đổi iframe sang tập 2embed và ghi nhớ tiến độ xem.
  selectedEpisode = episodeNumber;
  player.src = `https://www.2embed.cc/embedtv/${encodeURIComponent(id)}&s=${seasonNumber}&e=${episodeNumber}`;
  document.querySelectorAll(".episode").forEach(button=>button.classList.toggle("active",Number(button.dataset.episode)===episodeNumber));
  document.querySelector("#episode-caption").textContent = `Mùa ${seasonNumber} · Tập ${episodeNumber}`;
  LA.saveProgress(anime, seasonNumber, episodeNumber);
  const url = new URL(location.href); url.searchParams.set("s", seasonNumber); url.searchParams.set("e", episodeNumber); url.searchParams.set("ep", episodeNumber); history.replaceState({}, "", url);
}
async function loadSeason(seasonNumber) {
  // Lấy tên/số tập của mùa đã chọn từ TMDB.
  try {
    const season = await LA.api(`/tv/${encodeURIComponent(id)}/season/${seasonNumber}`, { language: "ja-JP" });
    episodeList.innerHTML = (season.episodes || []).slice(0,12).map(ep=>`<button class="episode" data-episode="${ep.episode_number}" title="${LA.escapeHtml(ep.name||"")}">Tập ${ep.episode_number}</button>`).join("") || '<p class="muted">Mùa này chưa có danh sách tập.</p>';
    episodeList.onclick = event => { const button=event.target.closest("[data-episode]"); if(button) playEpisode(seasonNumber,Number(button.dataset.episode)); };
    playEpisode(seasonNumber,Math.min(selectedEpisode,season.episodes?.length||1));
  } catch (error) { LA.showError(episodeList,error); }
}
if (!id) document.querySelector("#watch-title").textContent = "Thiếu mã Anime";
else (async()=>{
  try {
    // Videos cung cấp trailer YouTube dự phòng; details xác nhận đây là anime Nhật.
    const [details,videos] = await Promise.all([LA.api(`/tv/${encodeURIComponent(id)}`,{language:"ja-JP"}),LA.api(`/tv/${encodeURIComponent(id)}/videos`,{language:"ja-JP"})]);
    if (!LA.japaneseAnime(details)) throw new Error("Chỉ hỗ trợ phát Anime Nhật được lọc từ thư viện ListAnime.");
    anime=details; document.title=`Xem ${anime.name} — ListAnime`; document.querySelector("#watch-title").textContent=anime.name; document.querySelector("#watch-subtitle").textContent=`${anime.number_of_seasons} mùa · ${anime.number_of_episodes} tập`;
    const trailer=(videos.results||[]).find(video=>video.site==="YouTube"&&video.type==="Trailer")||(videos.results||[]).find(video=>video.site==="YouTube");
    if(trailer){const button=document.querySelector("#trailer-button");button.hidden=false;button.addEventListener("click",()=>{player.src=`https://www.youtube.com/embed/${encodeURIComponent(trailer.key)}`;document.querySelector("#player-notice").textContent="Đang phát trailer dự phòng từ YouTube.";});}
    const seasons=(anime.seasons||[]).filter(season=>season.season_number>0);
    seasonSelect.innerHTML=seasons.map(season=>`<option value="${season.season_number}">Mùa ${season.season_number}</option>`).join("");
    let initialSeason=Number(params.get("s")||1);if(!seasons.some(s=>s.season_number===initialSeason))initialSeason=seasons[0]?.season_number||1;seasonSelect.value=initialSeason;
    seasonSelect.addEventListener("change",()=>{selectedEpisode=1;loadSeason(Number(seasonSelect.value));});
    await loadSeason(initialSeason);
    const favorite=document.querySelector("#favorite-button");const refreshFavorite=()=>{const active=LA.favorites().some(item=>String(item.id)===String(id));favorite.classList.toggle("active",active);favorite.textContent=active?"♥ Đã yêu thích":"♡ Thêm vào yêu thích";};
    refreshFavorite();favorite.addEventListener("click",()=>{LA.toggleFavorite(anime);refreshFavorite();});
    const commentForm=document.querySelector("#comment-form"),authNote=document.querySelector("#comment-auth-note");
    if(!LA.currentUser()){commentForm.hidden=true;authNote.innerHTML='<div class="notice">Đăng nhập để bình luận và đánh giá. <a href="./login.html">Đăng nhập →</a></div>';}
    commentForm.addEventListener("submit",event=>{event.preventDefault();const field=document.querySelector("#comment-text"),text=field.value.trim(),user=LA.currentUser();if(!text||!user)return;const list=LA.store.get(commentsKey(),[]);list.unshift({username:user.username,rating:Number(document.querySelector("#comment-rating").value),content:text,createdAt:Date.now()});LA.store.set(commentsKey(),list.slice(0,100));field.value="";drawComments();});drawComments();
  }catch(error){LA.showError(document.querySelector("#player-notice"),error);}
})();
