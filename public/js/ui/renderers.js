import { escapeHtml, formatTime } from './dom.js';

export function renderTrackCard(track, index) {
  return `<article data-track-idx="${index}" class="glass-card rounded-3xl p-3">
    <img src="${escapeHtml(track.artworkMedium)}" alt="${escapeHtml(track.title)}" loading="lazy">
    <h3>${track.explicit ? '<span title="Conteúdo explícito">E</span> ' : ''}${escapeHtml(track.title)}</h3>
    <button type="button" data-open-artist data-artist-id="${escapeHtml(track.artistId || '')}" data-artist-name="${escapeHtml(track.artist)}" class="artist-link block text-left">${escapeHtml(track.artist)}</button>
    <span>${formatTime(track.durationSec)}</span>
    <button data-action="play" data-idx="${index}" type="button">Tocar</button>
  </article>`;
}

export function renderPlaylistCard(playlist) {
  const covers = [...new Map(
    (playlist.tracks || [])
      .map((track) => track.artworkMedium || track.artworkLarge || '')
      .filter(Boolean)
      .map((cover) => [cover, cover])
  ).keys()].slice(0, 4);
  const mosaic = covers.length >= 4
    ? `<div class="grid grid-cols-2 gap-0.5 w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0">
        ${covers.map((cover) => `<img src="${escapeHtml(cover)}" alt="" class="w-full h-full object-cover" />`).join('')}
      </div>`
    : `<img src="${escapeHtml(covers[0] || 'https://placehold.co/200x200/10131c/64748b?text=Playlist')}" alt="" class="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0" />`;
  return `<div data-pl-id="${escapeHtml(playlist.id)}" class="glass-card rounded-2xl p-3 flex items-center gap-3 cursor-pointer">
    ${mosaic}
    <div class="min-w-0 flex-1">
      <h4 data-playlist-title="${escapeHtml(playlist.id)}" class="text-sm font-semibold text-white truncate">${escapeHtml(playlist.name)}</h4>
      <p class="text-xs text-white/50 mt-0.5">${playlist.tracks?.length || 0} ${(playlist.tracks?.length || 0) === 1 ? 'música' : 'músicas'}</p>
    </div>
    <button data-playlist-rename="${escapeHtml(playlist.id)}" class="p-2 rounded-xl text-white/45 hover:text-white hover:bg-white/10 shrink-0" title="Renomear playlist">
      <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
    </button>
  </div>`;
}

export function renderArtistTrackRow(track, index, source = 'top') {
  const image = track.artworkMedium || track.artwork || track.cover || '';
  const trackId = track.trackId || track.id || track.videoId || '';
  return `<article class="artist-track-row group flex items-center gap-3 px-3 py-2 rounded-2xl hover:bg-white/[0.06]">
    <span data-track-indicator data-track-id="${escapeHtml(trackId)}" data-track-number="${index + 1}" class="track-order">${index + 1}</span>
    <img src="${escapeHtml(image)}" alt="" loading="lazy" class="w-11 h-11 rounded-xl object-cover border border-white/10 shrink-0">
    <div class="min-w-0 flex-1">
      <h3 data-track-title data-track-id="${escapeHtml(trackId)}" class="text-sm font-semibold text-white truncate">${track.explicit ? '<span class="inline-flex mr-1 px-1 py-0.5 rounded border border-white/20 text-[9px] text-white/60" title="Conteúdo explícito">E</span>' : ''}${escapeHtml(track.title)}</h3>
      <p class="text-xs text-white/45 truncate">${escapeHtml(track.album || '')}</p>
    </div>
    <span class="text-[11px] font-mono-tech text-white/45 shrink-0">${formatTime(track.durationSec ?? track.duration)}</span>
    <div class="artist-track-actions flex items-center gap-1">
      <button type="button" data-artist-track-action="play" data-track-source="${source}" data-track-index="${index}" class="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10" title="Tocar">
        <i data-lucide="play" class="w-3.5 h-3.5"></i>
      </button>
      <button type="button" data-artist-track-action="favorite" data-track-source="${source}" data-track-index="${index}" class="p-2 rounded-lg text-white/45 hover:text-rose-400 hover:bg-white/10" title="Favoritar">
        <i data-lucide="heart" class="w-3.5 h-3.5"></i>
      </button>
      <button type="button" data-artist-track-action="queue" data-track-source="${source}" data-track-index="${index}" class="p-2 rounded-lg text-white/45 hover:text-white hover:bg-white/10" title="Adicionar esta faixa à fila">
        <i data-lucide="plus" class="w-3.5 h-3.5"></i>
      </button>
      <button type="button" data-artist-track-action="playlist" data-track-source="${source}" data-track-index="${index}" class="p-2 rounded-lg text-white/45 hover:text-white hover:bg-white/10" title="Adicionar à playlist">
        <i data-lucide="list-plus" class="w-3.5 h-3.5"></i>
      </button>
    </div>
  </article>`;
}

export function renderArtistAlbumCard(album) {
  const releaseYear = String(album.releaseDate || '').slice(0, 4);
  const recordType = /single|ep/i.test(album.recordType || '') ? 'SINGLE' : 'ÁLBUM';
  return `<button type="button" data-artist-album="${escapeHtml(album.id)}" class="artist-album-card glass-card rounded-2xl p-3 text-left min-w-0">
    <div class="relative aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10">
      <img src="${escapeHtml(album.cover)}" alt="" loading="lazy" class="w-full h-full object-cover transition-transform duration-300">
      <span class="absolute top-2 left-2 px-2 py-1 rounded-lg bg-black/55 backdrop-blur text-[9px] font-bold tracking-wider text-white/80">${recordType}</span>
    </div>
    <span class="block mt-2.5 text-sm font-semibold text-white truncate">${escapeHtml(album.title)}</span>
    <span class="block mt-0.5 text-xs text-white/45">${escapeHtml(releaseYear || 'Ano desconhecido')}</span>
  </button>`;
}
