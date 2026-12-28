import { ImagePlus, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import type { ConversationEntity, Lang, StoreEntity } from '../types/marketplace';

interface ChatViewProps {
  lang: Lang;
  userUid: string;
  conversations: ConversationEntity[];
  stores: StoreEntity[];
  initialStoreId?: string;
  onSendMessage: (storeId: string, text: string, imageUrl?: string) => void;
}

export function ChatView({
  lang,
  userUid,
  conversations,
  stores,
  initialStoreId,
  onSendMessage,
}: ChatViewProps) {
  const [activeStoreId, setActiveStoreId] = useState(
    initialStoreId || conversations[0]?.storeId || stores[0]?.id || ''
  );
  const [draft, setDraft] = useState('');
  const [attachedImg, setAttachedImg] = useState('');

  const activeConv = conversations.find((c) => c.storeId === activeStoreId);
  const activeStore = stores.find((s) => s.id === activeStoreId);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setAttachedImg(reader.result);
    };
    reader.readAsDataURL(f);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStoreId || (!draft.trim() && !attachedImg)) return;
    onSendMessage(activeStoreId, draft, attachedImg || undefined);
    setDraft('');
    setAttachedImg('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="font-display text-2xl font-extrabold text-[#0E1E19]">
        {lang === 'ar' ? 'المحادثات مع البائعين' : 'Messagerie client — vendeur'}
      </h1>

      <div className="mt-5 grid min-h-[480px] overflow-hidden rounded-3xl border border-[#E5E2D9] bg-white lg:grid-cols-12">
        <aside className="border-b border-[#E5E2D9] bg-[#FAF9F6] p-3 lg:col-span-4 lg:border-b-0 lg:border-e">
          <div className="space-y-1.5">
            {stores.filter((s) => s.status === 'approved').map((store) => {
              const conv = conversations.find((c) => c.storeId === store.id);
              const active = store.id === activeStoreId;
              return (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => setActiveStoreId(store.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl p-3 text-start transition-colors ${
                    active ? 'bg-[#045643] text-white' : 'bg-white text-[#0E1E19] hover:bg-[#EFECE3]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold">{store.name}</p>
                    <p className={`truncate text-xs ${active ? 'text-[#CBE0D9]' : 'text-[#52615C]'}`}>
                      {conv?.messages.at(-1)?.text ?? store.city}
                    </p>
                  </div>
                  {conv && conv.unreadByCustomer > 0 && !active && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8102E] px-1.5 text-[10px] font-bold text-white">
                      {conv.unreadByCustomer}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex flex-col lg:col-span-8">
          <div className="border-b border-[#E5E2D9] px-5 py-3.5">
            <p className="font-display text-base font-extrabold text-[#0E1E19]">
              {activeStore?.name ?? 'DARNA MALL'}
            </p>
            <p className="text-xs text-[#52615C]">{activeStore?.ownerName}</p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-5">
            {!activeConv || activeConv.messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-[#7B8782]">
                <MessageCircle className="h-8 w-8 text-[#C9A24B]" />
                <p className="mt-2 text-sm">
                  {lang === 'ar' ? 'ابدأ محادثة مع المتجر' : 'Démarrez la conversation avec cette boutique.'}
                </p>
              </div>
            ) : (
              activeConv.messages.map((m) => {
                const mine = m.senderId === userUid;
                return (
                  <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${
                        mine ? 'bg-[#045643] text-white' : 'bg-[#F2F0EA] text-[#0E1E19]'
                      }`}
                    >
                      {m.imageUrl && (
                        <img src={m.imageUrl} alt="" className="mb-2 max-h-48 rounded-lg object-cover" />
                      )}
                      {m.text && <p>{m.text}</p>}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#E5E2D9] p-3">
            <label className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E5E2D9] text-[#52615C] hover:border-[#045643]">
              <ImagePlus className="h-4 w-4" />
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب رسالتك...' : 'Écrire un message...'}
              className="h-10 flex-1 rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#045643] focus:bg-white"
            />
            <button
              type="submit"
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#045643] px-4 text-xs font-bold text-white hover:bg-[#02382B]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
