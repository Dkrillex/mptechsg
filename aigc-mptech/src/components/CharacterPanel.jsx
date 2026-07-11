import { useState } from 'react';
import { Search, Heart, MessageCircle, Star, Filter, SlidersHorizontal, X } from 'lucide-react';

const characterCategories = ['All', 'Trending', 'Anime', 'Games', 'Film & TV', 'Original', 'VTuber'];

const characters = [
  { id: 1, name: 'Hatsune Miku', desc: 'Virtual singer, forever 16', category: 'Anime', avatar: 'https://picsum.photos/seed/c1/200/200', cover: 'https://picsum.photos/seed/c1b/400/300', likes: '12.3K', chats: '45.6K', rating: 4.9, tags: ['Singer', 'Cute', 'Energetic'] },
  { id: 2, name: 'Raiden Shogun', desc: 'Eternal Electro Archon of Inazuma', category: 'Games', avatar: 'https://picsum.photos/seed/c2/200/200', cover: 'https://picsum.photos/seed/c2b/400/300', likes: '8.9K', chats: '23.4K', rating: 4.8, tags: ['Powerful', 'Dignified', 'Elegant'] },
  { id: 3, name: 'Zero Two', desc: 'Darling in the Franxx partner', category: 'Anime', avatar: 'https://picsum.photos/seed/c3/200/200', cover: 'https://picsum.photos/seed/c3b/400/300', likes: '15.1K', chats: '67.8K', rating: 4.9, tags: ['Tsundere', 'Cute', 'Pink hair'] },
  { id: 4, name: 'Iron Man', desc: 'Tony Stark, genius inventor', category: 'Film & TV', avatar: 'https://picsum.photos/seed/c4/200/200', cover: 'https://picsum.photos/seed/c4b/400/300', likes: '6.7K', chats: '18.9K', rating: 4.7, tags: ['Witty', 'Genius', 'Hero'] },
  { id: 5, name: 'Lily the Fox', desc: 'Gentle and kind original character', category: 'Original', avatar: 'https://picsum.photos/seed/c5/200/200', cover: 'https://picsum.photos/seed/c5b/400/300', likes: '3.2K', chats: '9.1K', rating: 4.6, tags: ['Gentle', 'Healing', 'Fox ears'] },
  { id: 6, name: 'Ganyu', desc: 'Adeptus offspring of Liyue', category: 'Games', avatar: 'https://picsum.photos/seed/c6/200/200', cover: 'https://picsum.photos/seed/c6b/400/300', likes: '11.5K', chats: '34.2K', rating: 4.8, tags: ['Gentle', 'Diligent', 'Blue hair'] },
  { id: 7, name: 'Yor Forger', desc: 'Thorn Princess assassin', category: 'Anime', avatar: 'https://picsum.photos/seed/c7/200/200', cover: 'https://picsum.photos/seed/c7b/400/300', likes: '9.8K', chats: '28.7K', rating: 4.8, tags: ['Contrast', 'Cute', 'Strong'] },
  { id: 8, name: 'Luna', desc: 'Interstellar explorer virtual idol', category: 'VTuber', avatar: 'https://picsum.photos/seed/c8/200/200', cover: 'https://picsum.photos/seed/c8b/400/300', likes: '5.4K', chats: '14.3K', rating: 4.7, tags: ['Sci-fi', 'Energetic', 'Singing'] },
];

export default function CharacterPanel() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedChar, setSelectedChar] = useState(null);
  const [likedChars, setLikedChars] = useState(new Set());

  const filtered = characters.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.desc.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'All' || activeCategory === 'Trending' || c.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedChars((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="flex-1 h-screen overflow-y-auto">
      <div className="sticky top-0 z-10 bg-bg-primary/90 backdrop-blur-sm border-b border-border px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold text-text-primary">AI Characters</h1>
          <div className="relative w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search characters..."
              className="w-full pl-9 pr-3 py-2 bg-bg-tertiary border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-accent"
            />
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {characterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors cursor-pointer
                ${activeCategory === cat
                  ? 'bg-accent text-white'
                  : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((char) => (
            <div
              key={char.id}
              onClick={() => setSelectedChar(char)}
              className="rounded-xl overflow-hidden border border-border bg-bg-secondary hover:border-border-light transition-all cursor-pointer group"
            >
              <div className="h-32 relative overflow-hidden">
                <img src={char.cover} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={(e) => toggleLike(e, char.id)}
                  className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer
                    ${likedChars.has(char.id) ? 'bg-danger/80 text-white' : 'bg-black/40 text-white/80'}`}
                >
                  <Heart size={13} fill={likedChars.has(char.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="p-3 flex items-start gap-2.5">
                <img src={char.avatar} alt={char.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-bg-secondary -mt-7 relative" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-text-primary truncate">{char.name}</h3>
                  <p className="text-[11px] text-text-muted truncate">{char.desc}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-[10px] text-text-muted">
                    <span className="flex items-center gap-0.5"><MessageCircle size={10} /> {char.chats}</span>
                    <span className="flex items-center gap-0.5"><Heart size={10} /> {char.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedChar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setSelectedChar(null)}>
          <div className="bg-bg-secondary rounded-xl w-[420px] border border-border shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="h-40 relative">
              <img src={selectedChar.cover} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
              <button onClick={() => setSelectedChar(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white cursor-pointer hover:bg-black/60">
                <X size={16} />
              </button>
            </div>
            <div className="px-5 pb-5 -mt-8 relative">
              <div className="flex items-end gap-3 mb-3">
                <img src={selectedChar.avatar} alt={selectedChar.name} className="w-16 h-16 rounded-xl object-cover ring-3 ring-bg-secondary" />
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">{selectedChar.name}</h2>
                  <div className="flex items-center gap-1 text-xs text-warning">
                    <Star size={12} fill="currentColor" /> {selectedChar.rating}
                  </div>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-3">{selectedChar.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selectedChar.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] bg-accent/10 text-accent">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-4 mb-4 text-xs text-text-muted">
                <span className="flex items-center gap-1"><MessageCircle size={13} /> {selectedChar.chats} chats</span>
                <span className="flex items-center gap-1"><Heart size={13} /> {selectedChar.likes} likes</span>
              </div>
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to text-white text-sm font-medium hover:opacity-90 cursor-pointer flex items-center justify-center gap-1.5">
                <MessageCircle size={16} />
                Start Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
