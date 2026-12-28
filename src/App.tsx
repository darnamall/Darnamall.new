import { Home, MessageCircle, Radio, User, Zap } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdminHQView } from './components/AdminHQView';
import { AwardsView } from './components/AwardsView';
import { CartConflictModal } from './components/CartConflictModal';
import { CartDrawer } from './components/CartDrawer';
import { ChatView } from './components/ChatView';
import { CheckoutModal } from './components/CheckoutModal';
import { DarnaExpressView } from './components/DarnaExpressView';
import { DarnaLiveView } from './components/DarnaLiveView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LegalPagesView } from './components/LegalPagesView';
import { LoyaltyView } from './components/LoyaltyView';
import { MarketplaceHome } from './components/MarketplaceHome';
import { OfflineBanner } from './components/PWAInstallButton';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProfileView } from './components/ProfileView';
import { SellerDashboardView } from './components/SellerDashboardView';
import { SiteFooter } from './components/SiteFooter';
import { StorefrontView } from './components/StorefrontView';
import { TopHeader } from './components/TopHeader';
import { I18N } from './data/translations';
import { useMarketplaceStore } from './hooks/useMarketplaceStore';
import type {
  AdminStaffMember,
  AppRoute,
  HomepageSectionsConfig,
  LegalTab,
  ProductEntity,
} from './types/marketplace';

interface PendingCartAdd {
  product: ProductEntity;
  opts?: {
    quantity?: number;
    selectedSize?: string;
    selectedColor?: string;
  };
}

function DarnaMallApp() {
  const store = useMarketplaceStore();
  const t = I18N[store.lang];

  const [route, setRoute] = useState<AppRoute>('home');
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [chatStoreId, setChatStoreId] = useState<string | undefined>(undefined);
  const [legalTab, setLegalTab] = useState<LegalTab>('about');

  const [activeProduct, setActiveProduct] = useState<ProductEntity | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [pendingAdd, setPendingAdd] = useState<PendingCartAdd | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  // Close overlays with Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (pendingAdd) {
        setPendingAdd(null);
      } else if (checkoutOpen) {
        setCheckoutOpen(false);
      } else if (cartOpen) {
        setCartOpen(false);
      } else if (activeProduct) {
        setActiveProduct(null);
      } else if (route === 'live') {
        setRoute('home');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pendingAdd, checkoutOpen, cartOpen, activeProduct, route]);

  const cartCount = useMemo(
    () => store.cart.items.reduce((sum, item) => sum + item.quantity, 0),
    [store.cart.items]
  );

  const unreadChatCount = useMemo(
    () =>
      store.conversations.reduce(
        (sum, c) =>
          sum + (c.customerId === store.user.uid ? c.unreadByCustomer : c.unreadBySeller),
        0
      ),
    [store.conversations, store.user.uid]
  );

  const approvedStoreMap = useMemo(() => {
    const m = new Map<string, (typeof store.stores)[number]>();
    store.stores.forEach((s) => m.set(s.id, s));
    return m;
  }, [store.stores]);

  const currentStore = selectedStoreId ? approvedStoreMap.get(selectedStoreId) : undefined;
  const currentCartStore = store.cart.storeId ? approvedStoreMap.get(store.cart.storeId) : undefined;
  const incomingStore = pendingAdd ? approvedStoreMap.get(pendingAdd.product.storeId) : undefined;

  const relatedProducts = useMemo(() => {
    if (!activeProduct) return [];
    return store.products
      .filter(
        (p) =>
          p.id !== activeProduct.id &&
          (p.category === activeProduct.category || p.storeId === activeProduct.storeId)
      )
      .slice(0, 4);
  }, [activeProduct, store.products]);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    if (next !== 'live') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openStore = (storeId: string) => {
    const target = store.stores.find((s) => s.id === storeId);
    // Owner tile opens Seller Dashboard directly; public visitors see Storefront
    if (target && target.ownerId === store.user.uid) {
      navigate('seller');
      return;
    }
    setSelectedStoreId(storeId);
    navigate('store');
  };

  const openChat = (storeId?: string) => {
    setChatStoreId(storeId);
    navigate('chat');
  };

  const openLegal = (tab: LegalTab) => {
    setLegalTab(tab);
    navigate('legal');
  };

  const handleAddToCart = (
    product: ProductEntity,
    opts?: { quantity?: number; selectedSize?: string; selectedColor?: string }
  ): boolean => {
    const result = store.addToCart(product, opts);
    if (result === 'conflict') {
      setPendingAdd({ product, opts });
      return false;
    }
    showToast(
      store.lang === 'ar'
        ? `تمت إضافة "${product.name}" إلى السلة.`
        : `« ${product.name} » ajouté au panier.`
    );
    return true;
  };

  const handleBuyNow = (
    product: ProductEntity,
    opts: { quantity: number; selectedSize?: string; selectedColor?: string }
  ) => {
    const added = handleAddToCart(product, opts);
    if (added) {
      setActiveProduct(null);
      setCheckoutOpen(true);
    }
  };

  const handleQuickAdd = (product: ProductEntity) => {
    handleAddToCart(product, {
      quantity: 1,
      selectedSize: product.sizes?.[0],
      selectedColor: product.colors?.[0],
    });
  };

  const handleSelectRewardForCart = (rewardId: string) => {
    store.applyLoyaltyRewardToCart(rewardId);
    showToast(
      store.lang === 'ar'
        ? 'تم تطبيق المكافأة في سلتك.'
        : 'Récompense fidélité appliquée au panier.'
    );
    if (cartCount > 0) {
      setCartOpen(true);
    }
  };

  const handleToggleLang = () => {
    store.setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  };

  const handleMarkAllRead = () => {
    store.setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Admin HQ mutations
  const handleToggleReward = (rewardId: string) => {
    if (!store.isAdmin) return;
    store.setRewards((prev) =>
      prev.map((r) => (r.id === rewardId ? { ...r, active: !r.active } : r))
    );
    store.addAudit('REWARD_TOGGLED', rewardId);
  };

  const handleToggleEvent = (eventId: string) => {
    if (!store.isAdmin) return;
    store.setEvents((prev) =>
      prev.map((ev) => (ev.id === eventId ? { ...ev, active: !ev.active } : ev))
    );
    store.addAudit('EVENT_TOGGLED', eventId);
  };

  const handleToggleAgent = (agentId: string) => {
    if (!store.isAdmin) return;
    store.setAiAgents((prev) =>
      prev.map((ag) => (ag.id === agentId ? { ...ag, enabled: !ag.enabled } : ag))
    );
    store.addAudit('AI_AGENT_TOGGLED', agentId);
  };

  const handleResolveTicket = (ticketId: string) => {
    if (!store.isAdmin) return;
    store.setSupportTickets((prev) =>
      prev.map((tk) => (tk.id === ticketId ? { ...tk, status: 'resolved' } : tk))
    );
    store.addAudit('TICKET_RESOLVED', ticketId);
  };

  const handleUpdateHomepage = (patch: Partial<HomepageSectionsConfig>) => {
    if (!store.isAdmin) return;
    store.setHomepageConfig((prev) => ({ ...prev, ...patch }));
    store.addAudit('HOMEPAGE_UPDATED', Object.keys(patch).join(', '));
  };

  const handleAddStaff = (member: AdminStaffMember) => {
    if (!store.isSuperOwner) return;
    store.setStaff((prev) => [...prev, member]);
    store.addAudit('STAFF_ADDED', `${member.email} (${member.role})`);
  };

  const showMobileBottomNav = route !== 'seller' && route !== 'live' && route !== 'admin';

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#12201C]">
      {route !== 'live' && (
        <TopHeader
          lang={store.lang}
          products={store.products}
          stores={store.stores}
          notifications={store.notifications}
          cartCount={cartCount}
          userDisplayName={store.user.displayName}
          onToggleLang={handleToggleLang}
          onNavigate={navigate}
          onOpenProduct={setActiveProduct}
          onOpenCart={() => setCartOpen(true)}
          onMarkAllRead={handleMarkAllRead}
        />
      )}

      <main className={`flex-1 ${showMobileBottomNav ? 'pb-16 md:pb-0' : ''}`}>
        {route === 'home' && (
          <MarketplaceHome
            lang={store.lang}
            stores={store.stores}
            products={store.products}
            followingOwnerIds={store.user.followingOwnerIds}
            homepageConfig={store.homepageConfig}
            onOpenProduct={setActiveProduct}
            onOpenStore={openStore}
            onQuickAdd={handleQuickAdd}
            onToggleFollowOwner={store.toggleFollowOwner}
            onNavigate={navigate}
          />
        )}

        {route === 'express' && (
          <DarnaExpressView
            lang={store.lang}
            products={store.products}
            stores={store.stores}
            onOpenProduct={setActiveProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {route === 'store' && currentStore && (
          <StorefrontView
            lang={store.lang}
            store={currentStore}
            products={store.products.filter((p) => p.storeId === currentStore.id)}
            isFollowingOwner={store.user.followingOwnerIds.includes(currentStore.ownerId)}
            isOwner={currentStore.ownerId === store.user.uid}
            onBack={() => navigate('home')}
            onToggleFollowOwner={store.toggleFollowOwner}
            onOpenProduct={setActiveProduct}
            onQuickAdd={handleQuickAdd}
            onOpenChat={(id) => openChat(id)}
            onManageStore={() => navigate('seller')}
          />
        )}

        {route === 'store' && !currentStore && (
          <MarketplaceHome
            lang={store.lang}
            stores={store.stores}
            products={store.products}
            followingOwnerIds={store.user.followingOwnerIds}
            homepageConfig={store.homepageConfig}
            onOpenProduct={setActiveProduct}
            onOpenStore={openStore}
            onQuickAdd={handleQuickAdd}
            onToggleFollowOwner={store.toggleFollowOwner}
            onNavigate={navigate}
          />
        )}

        {route === 'awards' && (
          <AwardsView
            lang={store.lang}
            stores={store.stores}
            products={store.products}
            awardsHistory={store.awardsHistory}
            onOpenStore={openStore}
          />
        )}

        {route === 'loyalty' && (
          <LoyaltyView
            lang={store.lang}
            points={store.user.loyaltyPoints}
            rewards={store.rewards}
            history={store.loyaltyHistory}
            appliedRewardId={store.cart.appliedRewardId}
            onSelectRewardForCart={handleSelectRewardForCart}
          />
        )}

        {route === 'profile' && (
          <ProfileView
            lang={store.lang}
            user={store.user}
            isAdmin={store.isAdmin}
            stores={store.stores}
            orders={store.orders}
            onUpdateUser={(patch) => store.setUser((prev) => ({ ...prev, ...patch }))}
            onGoogleLogin={store.loginWithGoogle}
            onLogout={store.logout}
            onCreateStore={(input) => {
              store.createStore(input);
              showToast(
                store.lang === 'ar'
                  ? 'تم إرسال طلب إنشاء المتجر للمراجعة.'
                  : 'Boutique soumise pour validation HQ.'
              );
            }}
            onOpenStore={openStore}
            onOpenSellerDashboard={() => navigate('seller')}
            onNavigate={navigate}
          />
        )}

        {route === 'seller' && (
          <SellerDashboardView
            lang={store.lang}
            user={store.user}
            stores={store.stores}
            products={store.products}
            orders={store.orders}
            negotiations={store.negotiations}
            featuredRequests={store.featuredRequests}
            socialRequests={store.socialRequests}
            onAddProduct={store.addProduct}
            onDeleteProduct={store.deleteProduct}
            onUpdateOrderStatus={store.updateOrderStatus}
            onRespondNegotiation={store.respondNegotiation}
            onSubmitFeatured={store.submitFeaturedRequest}
            onSubmitSocial={store.submitSocialRequest}
            onOpenChat={() => openChat()}
          />
        )}

        {route === 'chat' && (
          <ChatView
            lang={store.lang}
            userUid={store.user.uid}
            conversations={store.conversations}
            stores={store.stores}
            initialStoreId={chatStoreId}
            onSendMessage={store.sendMessage}
          />
        )}

        {route === 'legal' && (
          <LegalPagesView
            lang={store.lang}
            tab={legalTab}
            onChangeTab={setLegalTab}
            onSubmitTicket={(ticket) => {
              store.submitSupportTicket(ticket);
              showToast(
                store.lang === 'ar'
                  ? 'تم استلام رسالتك بنجاح.'
                  : 'Ticket envoyé au support.'
              );
            }}
          />
        )}

        {route === 'admin' && (
          <AdminHQView
            lang={store.lang}
            isAuthorized={store.isAdmin}
            isSuperOwner={store.isSuperOwner}
            currentEmail={store.user.email}
            stores={store.stores}
            products={store.products}
            orders={store.orders}
            payments={store.payments}
            featuredRequests={store.featuredRequests}
            socialRequests={store.socialRequests}
            rewards={store.rewards}
            awardsHistory={store.awardsHistory}
            supportTickets={store.supportTickets}
            conversations={store.conversations}
            liveSessions={store.liveSessions}
            events={store.events}
            aiAgents={store.aiAgents}
            auditLogs={store.auditLogs}
            staff={store.staff}
            homepageConfig={store.homepageConfig}
            onUpdateStoreStatus={store.updateStoreStatus}
            onDeleteProduct={store.deleteProduct}
            onUpdateOrderStatus={store.updateOrderStatus}
            onReviewPayment={store.reviewPayment}
            onReviewFeatured={store.reviewFeaturedRequest}
            onUpdateSocialStatus={store.updateSocialRequestStatus}
            onToggleReward={handleToggleReward}
            onToggleEvent={handleToggleEvent}
            onToggleAgent={handleToggleAgent}
            onResolveTicket={handleResolveTicket}
            onUpdateHomepage={handleUpdateHomepage}
            onAddStaff={handleAddStaff}
          />
        )}
      </main>

      {route !== 'live' && route !== 'admin' && (
        <SiteFooter
          lang={store.lang}
          isAdmin={store.isAdmin}
          onToggleLang={handleToggleLang}
          onNavigate={navigate}
          onOpenLegal={openLegal}
        />
      )}

      {/* Fullscreen DARNA LIVE overlay */}
      {route === 'live' && (
        <DarnaLiveView
          lang={store.lang}
          sessions={store.liveSessions}
          products={store.products}
          onClose={() => navigate('home')}
          onPostComment={store.postLiveComment}
          onLike={store.likeLiveSession}
          onOpenProduct={(p) => setActiveProduct(p)}
          onQuickAdd={handleQuickAdd}
        />
      )}

      {/* Mobile bottom navigation */}
      {showMobileBottomNav && (
        <nav className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-[#E5E2D9] bg-white/95 backdrop-blur-sm shadow-lg md:hidden">
          {(
            [
              { id: 'home', label: t.navHome, icon: Home },
              { id: 'express', label: 'Express', icon: Zap },
              { id: 'live', label: 'Live', icon: Radio },
              { id: 'chat', label: t.navChat, icon: MessageCircle, badge: unreadChatCount },
              { id: 'profile', label: t.myProfile, icon: User },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative flex flex-1 flex-col items-center gap-0.5 text-[10px] font-bold transition-colors ${
                  active ? 'text-[#045643]' : 'text-[#6B7773]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#045643]' : ''}`} />
                <span>{item.label}</span>
                {'badge' in item && item.badge > 0 && (
                  <span className="absolute top-0.5 right-[22%] flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#C8102E] px-1 text-[9px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}

      {/* Product Detail Modal */}
      {activeProduct && (
        <ProductDetailModal
          lang={store.lang}
          product={activeProduct}
          store={approvedStoreMap.get(activeProduct.storeId)}
          relatedProducts={relatedProducts}
          onClose={() => setActiveProduct(null)}
          onOpenStore={openStore}
          onOpenProduct={setActiveProduct}
          onAddToCart={(p, opts) => {
            const ok = handleAddToCart(p, opts);
            if (ok) setActiveProduct(null);
          }}
          onBuyNow={handleBuyNow}
          onSubmitNegotiation={(p, price, msg) => {
            store.createNegotiation(p, price, msg);
            showToast(
              store.lang === 'ar'
                ? 'تم إرسال عرض السعر للبائع.'
                : 'Offre de prix envoyée au vendeur.'
            );
          }}
          onOpenChat={(storeId) => openChat(storeId)}
        />
      )}

      {/* Single-Store Cart Conflict Modal */}
      {pendingAdd && (
        <CartConflictModal
          lang={store.lang}
          currentStoreName={currentCartStore?.name ?? 'Boutique'}
          incomingStoreName={incomingStore?.name ?? 'Boutique'}
          onFinishCurrent={() => {
            setPendingAdd(null);
            setCartOpen(true);
          }}
          onClearAndSwitch={() => {
            store.addToCart(pendingAdd.product, {
              ...pendingAdd.opts,
              forceReplace: true,
            });
            showToast(
              store.lang === 'ar'
                ? `تم تبديل السلة وإضافة "${pendingAdd.product.name}".`
                : `Panier remplacé avec « ${pendingAdd.product.name} ».`
            );
            setPendingAdd(null);
          }}
          onCancel={() => setPendingAdd(null)}
        />
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <CartDrawer
          lang={store.lang}
          cart={store.cart}
          products={store.products}
          stores={store.stores}
          rewards={store.rewards}
          userPoints={store.user.loyaltyPoints}
          onClose={() => setCartOpen(false)}
          onUpdateQty={store.updateCartQty}
          onClearCart={store.clearCart}
          onApplyReward={store.applyLoyaltyRewardToCart}
          onCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />
      )}

      {/* Flouci / D17 Checkout Modal */}
      {checkoutOpen && (
        <CheckoutModal
          lang={store.lang}
          user={store.user}
          cart={store.cart}
          products={store.products}
          rewards={store.rewards}
          onClose={() => setCheckoutOpen(false)}
          onSubmitOrder={store.createOrderWithPayment}
        />
      )}

      {/* Offline indicator */}
      <OfflineBanner lang={store.lang} />

      {/* Subtle transient toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#C9A24B]/50 bg-[#022B21] px-5 py-2.5 text-xs font-bold text-[#F2DF9F] shadow-xl md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DarnaMallApp />
    </ErrorBoundary>
  );
}
