import { useState, useEffect, useCallback } from 'react';
import { Search, Star, StarOff, Trash2, Bell, ExternalLink, ChevronDown, ChevronUp, X } from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────
interface CardPrice {
  low: number | null;
  mid: number | null;
  high: number | null;
  market: number | null;
  directLow: number | null;
}

interface CardImage {
  small: string;
  large: string;
}

interface PokemonCard {
  id: string;
  name: string;
  supertype: string;
  subtypes?: string[];
  hp?: string;
  number: string;
  set: { name: string; series: string };
  rarity?: string;
  images: CardImage;
  tcgplayer?: {
    url: string;
    updatedAt: string;
    prices?: {
      normal?: CardPrice;
      holofoil?: CardPrice;
      reverseHolofoil?: CardPrice;
      '1stEditionHolofoil'?: CardPrice;
    };
  };
}

interface WishlistItem {
  card: PokemonCard;
  targetPrice: number;
  priceType: string;
}

// ── Store definitions ──────────────────────────────────────────────────────
const STORES = [
  { name: 'TCGPlayer', color: '#e85d04', getUrl: (name: string) => `https://www.tcgplayer.com/search/pokemon/product?q=${encodeURIComponent(name)}&view=grid` },
  { name: 'Amazon', color: '#ff9900', getUrl: (name: string) => `https://www.amazon.com/s?k=${encodeURIComponent(name + ' pokemon card')}` },
  { name: 'eBay', color: '#e53238', getUrl: (name: string) => `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(name + ' pokemon card')}` },
  { name: 'GameStop', color: '#e4002b', getUrl: (name: string) => `https://www.gamestop.com/search#q=${encodeURIComponent(name + ' pokemon')}&t=All` },
  { name: 'Troll & Toad', color: '#2d6a4f', getUrl: (name: string) => `https://www.trollandtoad.com/search-results?search-field=${encodeURIComponent(name)}&category-id=2` },
  { name: 'Card Kingdom', color: '#1b4332', getUrl: (name: string) => `https://www.cardkingdom.com/catalog/search?search=${encodeURIComponent(name)}&filter[tab]=pokemon` },
  { name: 'Star City Games', color: '#c9184a', getUrl: (name: string) => `https://starcitygames.com/search/?search_query=${encodeURIComponent(name)}&card_type=pokemon` },
  { name: 'Channel Fireball', color: '#f77f00', getUrl: (name: string) => `https://channelfireball.com/search/?q=${encodeURIComponent(name)}` },
  { name: 'Dave & Adam\'s', color: '#0077b6', getUrl: (name: string) => `https://www.dacardworld.com/gaming/pokemon?q=${encodeURIComponent(name)}` },
  { name: 'Collector\'s Cache', color: '#6a0572', getUrl: (name: string) => `https://www.collectorscache.com/advanced_search?search_query=${encodeURIComponent(name)}` },
  { name: 'Pokémon Center', color: '#cc0000', getUrl: (name: string) => `https://www.pokemoncenter.com/en-us/search?q=${encodeURIComponent(name)}` },
];

// ── Helpers ────────────────────────────────────────────────────────────────
function getBestPrice(card: PokemonCard): { price: number | null; label: string } {
  const prices = card.tcgplayer?.prices;
  if (!prices) return { price: null, label: '' };
  const order = ['holofoil', 'normal', '1stEditionHolofoil', 'reverseHolofoil'] as const;
  for (const key of order) {
    const p = prices[key as keyof typeof prices];
    if (p?.market) return { price: p.market, label: key };
    if (p?.mid) return { price: p.mid, label: key };
  }
  return { price: null, label: '' };
}

function fmt(n: number | null | undefined) {
  if (n == null) return '—';
  return `$${n.toFixed(2)}`;
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function PokeTracker() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PokemonCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedCard, setSelectedCard] = useState<PokemonCard | null>(null);
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try { return JSON.parse(localStorage.getItem('poke-wishlist') || '[]'); } catch { return []; }
  });
  const [targetInput, setTargetInput] = useState('');
  const [priceTypeInput, setPriceTypeInput] = useState('normal');
  const [showWishlist, setShowWishlist] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  // Persist wishlist
  useEffect(() => {
    localStorage.setItem('poke-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Check price alerts on load
  useEffect(() => {
    const triggered = wishlist.filter(item => {
      const prices = item.card.tcgplayer?.prices;
      if (!prices) return false;
      const p = prices[item.priceType as keyof typeof prices];
      const price = p?.market ?? p?.mid ?? null;
      return price !== null && price <= item.targetPrice;
    });
    if (triggered.length > 0) {
      setAlertMsg(`🔔 Price alert! ${triggered.map(t => t.card.name).join(', ')} ${triggered.length === 1 ? 'is' : 'are'} at or below your target price.`);
    }
  }, []);

  const searchCards = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setResults([]);
    setSelectedCard(null);
    try {
      const res = await fetch(
        `https://api.pokemontcg.io/v2/cards?q=name:"${encodeURIComponent(query.trim())}"&pageSize=20&orderBy=-set.releaseDate`
      );
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = await res.json();
      setResults(data.data || []);
      if (!data.data?.length) setError('No cards found. Try a different name.');
    } catch (e: unknown) {
      setError('Could not reach the Pokémon TCG API. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') searchCards();
  };

  const addToWishlist = () => {
    if (!selectedCard) return;
    const target = parseFloat(targetInput);
    if (isNaN(target) || target <= 0) return;
    setWishlist(prev => {
      const filtered = prev.filter(w => w.card.id !== selectedCard.id);
      return [...filtered, { card: selectedCard, targetPrice: target, priceType: priceTypeInput }];
    });
    setTargetInput('');
    setAlertMsg('✅ Added to wishlist!');
    setTimeout(() => setAlertMsg(''), 3000);
  };

  const removeFromWishlist = (id: string) => {
    setWishlist(prev => prev.filter(w => w.card.id !== id));
  };

  const isInWishlist = selectedCard ? wishlist.some(w => w.card.id === selectedCard.id) : false;

  return (
    <div style={{ minHeight: '100vh', background: '#0a0f1a', color: '#e2e8f0', fontFamily: "'Inter', sans-serif" }}>
      {/* ── Header ── */}
      <div style={{ background: 'linear-gradient(135deg, #1a0533 0%, #0a0f1a 50%, #001a33 100%)', borderBottom: '1px solid rgba(255,200,0,0.2)', padding: '1.5rem 1.5rem 1rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, background: 'linear-gradient(90deg, #ffd700, #ff6b35, #ee1515)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ⚡ PokéTracker
              </h1>
              <p style={{ margin: '0.25rem 0 0', color: '#94a3b8', fontSize: '0.85rem' }}>Live Pokémon TCG Card Prices &amp; Store Links</p>
            </div>
            <button
              onClick={() => setShowWishlist(v => !v)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: showWishlist ? '#ffd700' : 'rgba(255,215,0,0.15)', color: showWishlist ? '#0a0f1a' : '#ffd700', border: '1px solid rgba(255,215,0,0.4)', borderRadius: 8, padding: '0.6rem 1.2rem', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem' }}
            >
              <Star size={16} />
              Wishlist ({wishlist.length})
              {showWishlist ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          {/* Search */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search any card name… Charizard, Pikachu, Mewtwo…"
                style={{ width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, padding: '0.75rem 1rem 0.75rem 2.75rem', color: '#e2e8f0', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
            <button
              onClick={searchCards}
              disabled={loading}
              style={{ background: 'linear-gradient(135deg, #ee1515, #c0392b)', color: '#fff', border: 'none', borderRadius: 8, padding: '0.75rem 1.75rem', fontWeight: 700, fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, whiteSpace: 'nowrap' }}
            >
              {loading ? 'Searching…' : 'Search'}
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '1.5rem' }}>
        {/* Alert */}
        {alertMsg && (
          <div style={{ background: 'rgba(255,215,0,0.15)', border: '1px solid rgba(255,215,0,0.4)', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#ffd700' }}>
            <span>{alertMsg}</span>
            <button onClick={() => setAlertMsg('')} style={{ background: 'none', border: 'none', color: '#ffd700', cursor: 'pointer' }}><X size={16} /></button>
          </div>
        )}

        {/* Wishlist Panel */}
        {showWishlist && (
          <div style={{ background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.2)', borderRadius: 12, padding: '1.25rem', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: '0 0 1rem', color: '#ffd700', fontSize: '1rem', fontWeight: 700 }}>⭐ My Wishlist</h3>
            {wishlist.length === 0 ? (
              <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>No cards yet. Search for a card and add it with a target price.</p>
            ) : (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {wishlist.map(item => {
                  const prices = item.card.tcgplayer?.prices;
                  const p = prices?.[item.priceType as keyof typeof prices];
                  const current = p?.market ?? p?.mid ?? null;
                  const hit = current !== null && current <= item.targetPrice;
                  return (
                    <div key={item.card.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: hit ? 'rgba(0,200,100,0.1)' : 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '0.75rem', border: hit ? '1px solid rgba(0,200,100,0.4)' : '1px solid rgba(255,255,255,0.08)' }}>
                      <img src={item.card.images.small} alt={item.card.name} style={{ width: 48, height: 68, objectFit: 'contain', borderRadius: 4 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0' }}>{item.card.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{item.card.set.name} · {item.priceType}</div>
                        <div style={{ fontSize: '0.8rem', marginTop: 2 }}>
                          <span style={{ color: '#94a3b8' }}>Target: </span>
                          <span style={{ color: '#ffd700', fontWeight: 700 }}>{fmt(item.targetPrice)}</span>
                          <span style={{ color: '#94a3b8', marginLeft: 12 }}>Current: </span>
                          <span style={{ color: hit ? '#00c864' : '#e2e8f0', fontWeight: 700 }}>{fmt(current)}</span>
                          {hit && <span style={{ marginLeft: 8, color: '#00c864', fontWeight: 700 }}>🎯 Target hit!</span>}
                        </div>
                      </div>
                      <button onClick={() => removeFromWishlist(item.card.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 4 }}><Trash2 size={16} /></button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Error */}
        {error && <p style={{ color: '#f87171', textAlign: 'center', padding: '2rem 0' }}>{error}</p>}

        {/* Results grid */}
        {results.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {results.map(card => {
              const { price } = getBestPrice(card);
              const active = selectedCard?.id === card.id;
              return (
                <div
                  key={card.id}
                  onClick={() => setSelectedCard(active ? null : card)}
                  style={{ cursor: 'pointer', borderRadius: 10, border: active ? '2px solid #ffd700' : '2px solid transparent', background: active ? 'rgba(255,215,0,0.08)' : 'rgba(255,255,255,0.04)', padding: '0.75rem', transition: 'all 0.15s', textAlign: 'center' }}
                >
                  <img src={card.images.small} alt={card.name} style={{ width: '100%', borderRadius: 6, display: 'block' }} />
                  <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', fontWeight: 700, color: '#e2e8f0', lineHeight: 1.3 }}>{card.name}</div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 2 }}>{card.set.name}</div>
                  {price !== null && (
                    <div style={{ marginTop: 4, fontSize: '0.8rem', fontWeight: 700, color: '#ffd700' }}>{fmt(price)}</div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Selected card detail panel */}
        {selectedCard && (
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,215,0,0.2)', borderRadius: 14, padding: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              {/* Card image */}
              <div style={{ flexShrink: 0 }}>
                <img src={selectedCard.images.large} alt={selectedCard.name} style={{ width: 200, borderRadius: 10, display: 'block' }} />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 220 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div>
                    <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.4rem', fontWeight: 900, color: '#ffd700' }}>{selectedCard.name}</h2>
                    <div style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{selectedCard.set.name} · {selectedCard.set.series} · #{selectedCard.number}</div>
                    {selectedCard.rarity && <div style={{ marginTop: 4, fontSize: '0.8rem', color: '#a78bfa' }}>{selectedCard.rarity}</div>}
                  </div>
                  <button
                    onClick={() => setSelectedCard(null)}
                    style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: 4 }}
                  ><X size={20} /></button>
                </div>

                {/* Price table */}
                {selectedCard.tcgplayer?.prices && (
                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live Prices (TCGPlayer)</div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          <th style={{ textAlign: 'left', padding: '0.35rem 0.5rem', color: '#64748b', fontWeight: 600 }}>Type</th>
                          <th style={{ textAlign: 'right', padding: '0.35rem 0.5rem', color: '#64748b', fontWeight: 600 }}>Low</th>
                          <th style={{ textAlign: 'right', padding: '0.35rem 0.5rem', color: '#64748b', fontWeight: 600 }}>Mid</th>
                          <th style={{ textAlign: 'right', padding: '0.35rem 0.5rem', color: '#ffd700', fontWeight: 700 }}>Market</th>
                          <th style={{ textAlign: 'right', padding: '0.35rem 0.5rem', color: '#64748b', fontWeight: 600 }}>High</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(selectedCard.tcgplayer.prices).map(([type, p]) => p && (
                          <tr key={type} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '0.35rem 0.5rem', color: '#e2e8f0', textTransform: 'capitalize' }}>{type.replace(/([A-Z])/g, ' $1').trim()}</td>
                            <td style={{ padding: '0.35rem 0.5rem', textAlign: 'right', color: '#94a3b8' }}>{fmt(p.low)}</td>
                            <td style={{ padding: '0.35rem 0.5rem', textAlign: 'right', color: '#94a3b8' }}>{fmt(p.mid)}</td>
                            <td style={{ padding: '0.35rem 0.5rem', textAlign: 'right', color: '#ffd700', fontWeight: 700 }}>{fmt(p.market)}</td>
                            <td style={{ padding: '0.35rem 0.5rem', textAlign: 'right', color: '#94a3b8' }}>{fmt(p.high)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {selectedCard.tcgplayer.updatedAt && (
                      <div style={{ fontSize: '0.7rem', color: '#475569', marginTop: '0.5rem' }}>Updated: {selectedCard.tcgplayer.updatedAt}</div>
                    )}
                  </div>
                )}

                {/* Wishlist add */}
                <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', marginBottom: 4 }}>Price Type</label>
                    <select
                      value={priceTypeInput}
                      onChange={e => setPriceTypeInput(e.target.value)}
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 6, padding: '0.5rem 0.75rem', color: '#e2e8f0', fontSize: '0.85rem' }}
                    >
                      {selectedCard.tcgplayer?.prices
                        ? Object.keys(selectedCard.tcgplayer.prices).map(k => (
                          <option key={k} value={k}>{k.replace(/([A-Z])/g, ' $1').trim()}</option>
                        ))
                        : <option value="normal">Normal</option>
                      }
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', marginBottom: 4 }}>Target Price ($)</label>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={targetInput}
                      onChange={e => setTargetInput(e.target.value)}
                      placeholder="e.g. 25.00"
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 6, padding: '0.5rem 0.75rem', color: '#e2e8f0', fontSize: '0.85rem', width: 120 }}
                    />
                  </div>
                  <button
                    onClick={addToWishlist}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: isInWishlist ? 'rgba(255,215,0,0.2)' : 'rgba(255,215,0,0.15)', color: '#ffd700', border: '1px solid rgba(255,215,0,0.4)', borderRadius: 6, padding: '0.5rem 1rem', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem' }}
                  >
                    {isInWishlist ? <StarOff size={15} /> : <Star size={15} />}
                    {isInWishlist ? 'Update Wishlist' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>
            </div>

            {/* Store buttons */}
            <div style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                🛒 Shop at 11 Stores
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {STORES.map(store => (
                  <a
                    key={store.name}
                    href={store.getUrl(selectedCard.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: `${store.color}22`, color: store.color, border: `1px solid ${store.color}55`, borderRadius: 6, padding: '0.45rem 0.9rem', fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none', transition: 'all 0.15s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${store.color}44`; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${store.color}22`; }}
                  >
                    {store.name}
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!loading && results.length === 0 && !error && (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#475569' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚡</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#64748b', margin: '0 0 0.5rem' }}>Search for any Pokémon card</p>
            <p style={{ fontSize: '0.9rem', margin: 0 }}>Try: <span style={{ color: '#ffd700', cursor: 'pointer' }} onClick={() => { setQuery('Charizard'); }}>Charizard</span>, <span style={{ color: '#ffd700', cursor: 'pointer' }} onClick={() => { setQuery('Pikachu'); }}>Pikachu</span>, <span style={{ color: '#ffd700', cursor: 'pointer' }} onClick={() => { setQuery('Mewtwo'); }}>Mewtwo</span>, <span style={{ color: '#ffd700', cursor: 'pointer' }} onClick={() => { setQuery('Blastoise'); }}>Blastoise</span></p>
          </div>
        )}
      </div>

      {/* Footer note */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '1rem 1.5rem', textAlign: 'center', fontSize: '0.75rem', color: '#334155' }}>
        Prices sourced from the <a href="https://pokemontcg.io" target="_blank" rel="noopener noreferrer" style={{ color: '#475569' }}>Pokémon TCG API</a> · Market data via TCGPlayer · Not affiliated with The Pokémon Company
      </div>
    </div>
  );
}
