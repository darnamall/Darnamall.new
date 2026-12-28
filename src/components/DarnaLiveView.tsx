import {
  Eye,
  Heart,
  Radio,
  Send,
  ShieldCheck,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { formatTnd } from '../data/translations';
import type {
  Lang,
  LiveSession,
  ProductEntity,
} from '../types/marketplace';
import { MarketplaceArtwork } from './MarketplaceArtwork';

interface DarnaLiveViewProps {
  lang: Lang;
  sessions: LiveSession[];
  products: ProductEntity[];
  onClose: () => void;
  onPostComment: (sessionId: string, text: string) => void;
  onLike: (sessionId: string) => void;
  onOpenProduct: (product: ProductEntity) => void;
  onQuickAdd: (product: ProductEntity) => void;
}

export function DarnaLiveView({
  lang,
  sessions,
  products,
  onClose,
  onPostComment,
  onLike,
  onOpenProduct,
  onQuickAdd,
}: DarnaLiveViewProps) {
  const [activeId, setActiveId] = useState(sessions[0]?.id ?? '');
  const [commentText, setCommentText] = useState('');
  const [shopDrawerOpen, setShopDrawerOpen] = useState(false);

  const session = sessions.find((s) => s.id === activeId) ?? sessions[0];
  if (!session) return null;

  const pinnedProducts = products.filter((p) => session.pinnedProductIds.includes(p.id));

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onPostComment(session.id, commentText);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#021913] text-white md:flex-row">
      {/* Fullscreen video stage (LiveKit-compatible room wrapper) */}
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-b from-[#044F3D] via-[#022A20] to-[#01140F] p-4 sm:p-6">
        {/* Top live overlay */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-3 py-1 text-xs font-extrabold">
              <Radio className="h-3.5 w-3.5" />
              {session.status === 'live' ? 'LIVE' : session.status.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs font-bold backdrop-blur-xs tabular-nums">
              <Eye className="h-3.5 w-3.5 text-[#F2DF9F]" />
              {session.viewerCount}
            </span>
            <span className="hidden items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-[#D4E6DF] sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C9A24B]" />
              {session.supervisorName}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Center stage showcase */}
        <div className="my-auto flex flex-col items-center text-center">
          <div className="w-56 overflow-hidden rounded-3xl border border-[#C9A24B]/50 shadow-2xl sm:w-72">
            {pinnedProducts[0] && (
              <MarketplaceArtwork
                kind={pinnedProducts[0].artworkKind}
                imageUrl={pinnedProducts[0].images[0]}
                alt={pinnedProducts[0].name}
              />
            )}
          </div>
          <h1 className="mt-5 max-w-lg font-display text-xl font-extrabold sm:text-2xl">
            {lang === 'ar' ? session.titleAr : session.titleFr}
          </h1>
          <p className="mt-1 text-xs text-[#F2DF9F]">
            {session.storeName} · {session.hostName}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#B8D2C9]">
            <Users className="h-3.5 w-3.5" />
            <span>
              LiveKit Room: {session.roomName} · {session.moderatorNames.join(', ')}
            </span>
          </p>
        </div>

        {/* Bottom action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {sessions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  s.id === session.id ? 'bg-[#C9A24B] text-[#0E1E19]' : 'bg-white/15 text-white'
                }`}
              >
                {s.storeName}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onLike(session.id)}
              className="flex h-11 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-bold backdrop-blur-xs hover:bg-white/25"
            >
              <Heart className="h-4 w-4 fill-[#C8102E] text-[#C8102E]" />
              <span className="tabular-nums">{session.likesCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setShopDrawerOpen(true)}
              className="flex h-11 items-center gap-2 rounded-full bg-[#C9A24B] px-5 text-xs font-extrabold text-[#0E1E19] hover:bg-[#DFBE6F]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {lang === 'ar' ? `المنتجات (${pinnedProducts.length})` : `Shopping (${pinnedProducts.length})`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Comments Panel */}
      <aside className="flex h-[38vh] w-full flex-col border-t border-white/15 bg-[#021E17] md:h-full md:w-80 md:border-t-0 md:border-s">
        <div className="border-b border-white/10 px-4 py-3 font-display text-sm font-bold text-[#F2DF9F]">
          {lang === 'ar' ? 'التعليقات المباشرة' : 'Commentaires en direct'}
        </div>
        <div className="flex-1 space-y-2.5 overflow-y-auto p-4 text-xs">
          {session.comments.map((c) => (
            <div key={c.id} className="rounded-xl bg-white/8 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className={`font-bold ${c.isModerator ? 'text-[#F2DF9F]' : 'text-white'}`}>
                  {c.author}
                  {c.isModerator ? ' · MOD' : ''}
                </span>
                <span className="text-[10px] text-[#9AB8AE] tabular-nums">{c.createdAt}</span>
              </div>
              <p className="mt-1 text-[#DCECE6]">{c.text}</p>
            </div>
          ))}
        </div>
        <form onSubmit={handleComment} className="flex gap-2 border-t border-white/10 p-3">
          <input
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder={lang === 'ar' ? 'اكتب تعليقاً...' : 'Envoyer un commentaire...'}
            className="h-10 flex-1 rounded-lg border border-white/15 bg-white/10 px-3 text-xs text-white placeholder:text-[#9AB8AE]"
          />
          <button type="submit" className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C9A24B] text-[#0E1E19]">
            <Send className="h-4 w-4" />
          </button>
        </form>
      </aside>

      {/* Pinned product modal */}
      {shopDrawerOpen && (
        <div className="fixed inset-0 z-60 flex items-end justify-center bg-black/60 p-4 sm:items-center" onClick={() => setShopDrawerOpen(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-5 text-[#0E1E19]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#EEEBE3] pb-3">
              <h3 className="font-display text-base font-extrabold">{lang === 'ar' ? 'منتجات البث المباشر' : 'Produits du Live'}</h3>
              <button type="button" onClick={() => setShopDrawerOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-3 space-y-3">
              {pinnedProducts.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-xl border border-[#E5E2D9] p-2.5">
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#EFECE3]">
                    <MarketplaceArtwork kind={p.artworkKind} imageUrl={p.images[0]} alt={p.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => { setShopDrawerOpen(false); onOpenProduct(p); }} className="truncate text-start font-display text-xs font-bold hover:text-[#045643]">
                      {p.name}
                    </button>
                    <p className="text-xs font-extrabold text-[#045643] tabular-nums">{formatTnd(p.price, lang)}</p>
                  </div>
                  <button type="button" onClick={() => onQuickAdd(p)} className="rounded-lg bg-[#045643] px-3 py-1.5 text-[11px] font-bold text-white">
                    + {lang === 'ar' ? 'سلة' : 'Panier'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
