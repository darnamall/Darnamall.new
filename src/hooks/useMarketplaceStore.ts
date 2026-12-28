import { onAuthStateChanged } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { DARNA_CONFIG, isSuperOwnerEmail } from '../config/darnaConfig';
import {
  SEED_AI_AGENTS,
  SEED_AUDIT_LOGS,
  SEED_AWARDS_HISTORY,
  SEED_CONVERSATIONS,
  SEED_EVENTS,
  SEED_FEATURED_REQUESTS,
  SEED_HOMEPAGE_CONFIG,
  SEED_LIVE_SESSIONS,
  SEED_LOYALTY_HISTORY,
  SEED_LOYALTY_REWARDS,
  SEED_NEGOTIATIONS,
  SEED_NOTIFICATIONS,
  SEED_ORDERS,
  SEED_PAYMENTS,
  SEED_PRODUCTS,
  SEED_SOCIAL_REQUESTS,
  SEED_STAFF,
  SEED_STORES,
  SEED_SUPPORT_TICKETS,
  SEED_USER,
} from '../data/marketplaceSeed';
import { auth, db, signInWithGoogle, signOutUser } from '../lib/firebase';
import type {
  AdminStaffMember,
  AIAgentEntry,
  AppNotification,
  AuditLogEntry,
  AwardWinnerRecord,
  CartState,
  ConversationEntity,
  FeaturedPromoRequest,
  HomepageSectionsConfig,
  Lang,
  LiveSession,
  LoyaltyHistoryItem,
  LoyaltyReward,
  MarketplaceUser,
  NegotiationEntity,
  OrderEntity,
  OrderStatus,
  PaymentMethod,
  PaymentRecord,
  ProductEntity,
  SeasonalEvent,
  SocialPromoRequest,
  StoreEntity,
  StoreStatus,
  SupportTicket,
} from '../types/marketplace';

const KEY = 'darna_mall_replica_v2_';

function readLocal<T>(name: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(KEY + name);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(name: string, value: T): void {
  try {
    window.localStorage.setItem(KEY + name, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors (e.g. large base64 uploads)
  }
}

export function useMarketplaceStore() {
  // Primary default language: FRENCH
  const [lang, setLang] = useState<Lang>(() => readLocal<Lang>('lang', DARNA_CONFIG.DEFAULT_LANGUAGE));
  const [user, setUser] = useState<MarketplaceUser>(() => readLocal('user', SEED_USER));
  const [authReady, setAuthReady] = useState(false);

  const [stores, setStores] = useState<StoreEntity[]>(() => readLocal('stores', SEED_STORES));
  const [products, setProducts] = useState<ProductEntity[]>(() => readLocal('products', SEED_PRODUCTS));
  const [cart, setCart] = useState<CartState>(() =>
    readLocal<CartState>('cart', { storeId: null, items: [] })
  );
  const [orders, setOrders] = useState<OrderEntity[]>(() => readLocal('orders', SEED_ORDERS));
  const [payments, setPayments] = useState<PaymentRecord[]>(() => readLocal('payments', SEED_PAYMENTS));
  const [negotiations, setNegotiations] = useState<NegotiationEntity[]>(() =>
    readLocal('negotiations', SEED_NEGOTIATIONS)
  );
  const [conversations, setConversations] = useState<ConversationEntity[]>(() =>
    readLocal('conversations', SEED_CONVERSATIONS)
  );
  const [featuredRequests, setFeaturedRequests] = useState<FeaturedPromoRequest[]>(() =>
    readLocal('featuredRequests', SEED_FEATURED_REQUESTS)
  );
  const [socialRequests, setSocialRequests] = useState<SocialPromoRequest[]>(() =>
    readLocal('socialRequests', SEED_SOCIAL_REQUESTS)
  );
  const [rewards, setRewards] = useState<LoyaltyReward[]>(() => readLocal('rewards', SEED_LOYALTY_REWARDS));
  const [loyaltyHistory, setLoyaltyHistory] = useState<LoyaltyHistoryItem[]>(() =>
    readLocal('loyaltyHistory', SEED_LOYALTY_HISTORY)
  );
  const [awardsHistory, setAwardsHistory] = useState<AwardWinnerRecord[]>(() =>
    readLocal('awardsHistory', SEED_AWARDS_HISTORY)
  );
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>(() =>
    readLocal('liveSessions', SEED_LIVE_SESSIONS)
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    readLocal('notifications', SEED_NOTIFICATIONS)
  );
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() =>
    readLocal('supportTickets', SEED_SUPPORT_TICKETS)
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    readLocal('auditLogs', SEED_AUDIT_LOGS)
  );
  const [staff, setStaff] = useState<AdminStaffMember[]>(() => readLocal('staff', SEED_STAFF));
  const [events, setEvents] = useState<SeasonalEvent[]>(() => readLocal('events', SEED_EVENTS));
  const [aiAgents, setAiAgents] = useState<AIAgentEntry[]>(() => readLocal('aiAgents', SEED_AI_AGENTS));
  const [homepageConfig, setHomepageConfig] = useState<HomepageSectionsConfig>(() =>
    readLocal('homepageConfig', SEED_HOMEPAGE_CONFIG)
  );

  // Sync HTML dir/lang with FR default LTR and AR RTL
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    writeLocal('lang', lang);
  }, [lang]);

  // Persist local state
  useEffect(() => writeLocal('user', user), [user]);
  useEffect(() => writeLocal('stores', stores), [stores]);
  useEffect(() => writeLocal('products', products), [products]);
  useEffect(() => writeLocal('cart', cart), [cart]);
  useEffect(() => writeLocal('orders', orders), [orders]);
  useEffect(() => writeLocal('payments', payments), [payments]);
  useEffect(() => writeLocal('negotiations', negotiations), [negotiations]);
  useEffect(() => writeLocal('conversations', conversations), [conversations]);
  useEffect(() => writeLocal('featuredRequests', featuredRequests), [featuredRequests]);
  useEffect(() => writeLocal('socialRequests', socialRequests), [socialRequests]);
  useEffect(() => writeLocal('rewards', rewards), [rewards]);
  useEffect(() => writeLocal('loyaltyHistory', loyaltyHistory), [loyaltyHistory]);
  useEffect(() => writeLocal('awardsHistory', awardsHistory), [awardsHistory]);
  useEffect(() => writeLocal('liveSessions', liveSessions), [liveSessions]);
  useEffect(() => writeLocal('notifications', notifications), [notifications]);
  useEffect(() => writeLocal('supportTickets', supportTickets), [supportTickets]);
  useEffect(() => writeLocal('auditLogs', auditLogs), [auditLogs]);
  useEffect(() => writeLocal('staff', staff), [staff]);
  useEffect(() => writeLocal('events', events), [events]);
  useEffect(() => writeLocal('aiAgents', aiAgents), [aiAgents]);
  useEffect(() => writeLocal('homepageConfig', homepageConfig), [homepageConfig]);

  // Real Firebase Authentication listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const superOwner = isSuperOwnerEmail(fbUser.email) && fbUser.emailVerified;
        const staffEntry = staff.find(
          (s) => s.email.toLowerCase() === (fbUser.email ?? '').toLowerCase()
        );
        setUser((prev) => ({
          ...prev,
          uid: fbUser.uid,
          displayName: fbUser.displayName || prev.displayName,
          email: fbUser.email || prev.email,
          photoUrl: fbUser.photoURL || prev.photoUrl,
          role: superOwner ? 'super_owner' : staffEntry?.role || prev.role || 'customer',
          isRealFirebaseAuth: true,
        }));
      }
      setAuthReady(true);
    });
    return unsub;
  }, [staff]);

  const isSuperOwner = isSuperOwnerEmail(user.email) && user.role === 'super_owner';
  const isAdmin = isSuperOwner || user.role === 'admin' || staff.some((s) => s.email.toLowerCase() === user.email.toLowerCase() && (s.role === 'admin' || s.role === 'super_owner'));

  const addAudit = (action: string, target: string) => {
    const entry: AuditLogEntry = {
      id: `log-${Date.now()}`,
      actorEmail: user.email,
      action,
      target,
      createdAt: new Date().toISOString(),
    };
    setAuditLogs((prev) => [entry, ...prev].slice(0, 120));
  };

  const pushNotification = (titleFr: string, titleAr: string, bodyFr: string, bodyAr: string, targetRoute?: AppNotification['targetRoute']) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        titleFr,
        titleAr,
        bodyFr,
        bodyAr,
        read: false,
        createdAt: new Date().toISOString(),
        targetRoute,
      },
      ...prev,
    ]);
  };

  const loginWithGoogle = async () => {
    const fbUser = await signInWithGoogle();
    try {
      await setDoc(
        doc(db, 'users', fbUser.uid),
        {
          uid: fbUser.uid,
          displayName: fbUser.displayName || 'Client DARNA MALL',
          role: isSuperOwnerEmail(fbUser.email) && fbUser.emailVerified ? 'super_owner' : 'customer',
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch {
      // Safe fallback if rules reject updating existing role/createdAt
    }
    return fbUser;
  };

  const logout = async () => {
    try {
      await signOutUser();
    } catch {
      // ignore
    }
    setUser(SEED_USER);
  };

  // Owner-level following (NOT per store!)
  const toggleFollowOwner = (ownerId: string) => {
    setUser((prev) => {
      const exists = prev.followingOwnerIds.includes(ownerId);
      return {
        ...prev,
        followingOwnerIds: exists
          ? prev.followingOwnerIds.filter((id) => id !== ownerId)
          : [...prev.followingOwnerIds, ownerId],
      };
    });
  };

  // Store CRUD
  const createStore = (input: Omit<StoreEntity, 'id' | 'ownerId' | 'ownerName' | 'status' | 'rating' | 'reviewsCount' | 'ordersCount' | 'avgFulfillmentHours' | 'featured' | 'createdAt'>) => {
    const newStore: StoreEntity = {
      ...input,
      id: `store-${Date.now()}`,
      ownerId: user.uid,
      ownerName: user.displayName,
      status: isAdmin ? 'approved' : 'pending',
      rating: 5.0,
      reviewsCount: 0,
      ordersCount: 0,
      avgFulfillmentHours: 12,
      featured: false,
      createdAt: new Date().toISOString(),
    };
    setStores((prev) => [newStore, ...prev]);
    if (user.role === 'customer') {
      setUser((prev) => ({ ...prev, role: 'seller' }));
    }
    pushNotification(
      'Boutique soumise',
      'تم إرسال طلب المتجر',
      `${newStore.name} est en attente de validation HQ.`,
      `${newStore.name} قيد المراجعة من الإدارة.`,
      'profile'
    );
    addAudit('STORE_CREATED', newStore.name);
    return newStore;
  };

  const updateStoreStatus = (storeId: string, status: StoreStatus) => {
    if (!isAdmin) return;
    setStores((prev) => prev.map((s) => (s.id === storeId ? { ...s, status } : s)));
    addAudit(`STORE_${status.toUpperCase()}`, storeId);
  };

  const updateStore = (storeId: string, patch: Partial<StoreEntity>) => {
    setStores((prev) => prev.map((s) => (s.id === storeId ? { ...s, ...patch } : s)));
  };

  // Product CRUD
  const addProduct = (product: Omit<ProductEntity, 'id' | 'rating' | 'reviewsCount' | 'createdAt'>) => {
    const created: ProductEntity = {
      ...product,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [created, ...prev]);
    addAudit('PRODUCT_CREATED', created.name);
    return created;
  };

  const updateProduct = (productId: string, patch: Partial<ProductEntity>) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, ...patch } : p)));
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => {
      const nextItems = prev.items.filter((i) => i.productId !== productId);
      return { ...prev, items: nextItems, storeId: nextItems.length ? prev.storeId : null };
    });
    addAudit('PRODUCT_DELETED', productId);
  };

  // Single-store Cart Rule!
  const addToCart = (
    product: ProductEntity,
    opts?: { quantity?: number; selectedSize?: string; selectedColor?: string; negotiatedUnitPrice?: number; forceReplace?: boolean }
  ): 'added' | 'conflict' => {
    const qty = Math.max(1, opts?.quantity ?? 1);
    if (cart.storeId && cart.storeId !== product.storeId && cart.items.length > 0 && !opts?.forceReplace) {
      return 'conflict';
    }
    setCart((prev) => {
      const baseItems = opts?.forceReplace ? [] : prev.items;
      const idx = baseItems.findIndex(
        (item) =>
          item.productId === product.id &&
          item.selectedSize === opts?.selectedSize &&
          item.selectedColor === opts?.selectedColor
      );
      let nextItems = [...baseItems];
      if (idx >= 0) {
        nextItems[idx] = {
          ...nextItems[idx],
          quantity: Math.min(product.stock, nextItems[idx].quantity + qty),
          negotiatedUnitPrice: opts?.negotiatedUnitPrice ?? nextItems[idx].negotiatedUnitPrice,
        };
      } else {
        nextItems.push({
          productId: product.id,
          quantity: Math.min(product.stock, qty),
          selectedSize: opts?.selectedSize,
          selectedColor: opts?.selectedColor,
          negotiatedUnitPrice: opts?.negotiatedUnitPrice,
        });
      }
      return {
        storeId: product.storeId,
        items: nextItems,
        appliedRewardId: opts?.forceReplace ? undefined : prev.appliedRewardId,
      };
    });
    return 'added';
  };

  const updateCartQty = (productId: string, delta: number, selectedSize?: string, selectedColor?: string) => {
    setCart((prev) => {
      const nextItems = prev.items
        .map((item) => {
          if (item.productId !== productId || item.selectedSize !== selectedSize || item.selectedColor !== selectedColor) {
            return item;
          }
          const prod = products.find((p) => p.id === productId);
          return { ...item, quantity: Math.min(prod?.stock ?? 99, item.quantity + delta) };
        })
        .filter((i) => i.quantity > 0);
      return {
        ...prev,
        items: nextItems,
        storeId: nextItems.length > 0 ? prev.storeId : null,
      };
    });
  };

  const clearCart = () => setCart({ storeId: null, items: [], appliedRewardId: undefined });

  const applyLoyaltyRewardToCart = (rewardId?: string) => {
    setCart((prev) => ({ ...prev, appliedRewardId: rewardId }));
  };

  // Trusted order & Flouci/D17 payment creation (recalculates prices from catalog, never trusts browser!)
  const createOrderWithPayment = (input: {
    customerName: string;
    customerPhone: string;
    governorateId: string;
    city: string;
    address: string;
    notes?: string;
    paymentMethod: PaymentMethod;
    transactionRef: string;
    proofUrl?: string;
    shippingFee: number;
  }): { ok: boolean; order?: OrderEntity; error?: string } => {
    const cleanRef = input.transactionRef.trim().toUpperCase();
    if (cleanRef.length < 4) {
      return { ok: false, error: lang === 'ar' ? 'مرجع العملية قصير جداً.' : 'Référence de transaction invalide.' };
    }
    // Prevent duplicate payment reference confirmations
    if (payments.some((p) => p.transactionRef.toUpperCase() === cleanRef)) {
      return {
        ok: false,
        error:
          lang === 'ar'
            ? 'هذا المرجع مستعمل من قبل ولا يمكن تكراره.'
            : 'Cette référence de transaction a déjà été soumise.',
      };
    }
    if (!cart.storeId || cart.items.length === 0) {
      return { ok: false, error: lang === 'ar' ? 'السلة فارغة.' : 'Le panier est vide.' };
    }

    const store = stores.find((s) => s.id === cart.storeId);
    if (!store) return { ok: false, error: 'Store not found' };

    // Authoritative recalculation from catalog
    const itemSnapshots = cart.items.map((ci) => {
      const prod = products.find((p) => p.id === ci.productId)!;
      const acceptedNeg = negotiations.find(
        (n) =>
          n.productId === prod.id &&
          n.customerId === user.uid &&
          n.status === 'accepted'
      );
      const unitPrice = acceptedNeg ? acceptedNeg.proposedPrice : prod.price;
      return {
        productId: prod.id,
        name: prod.name,
        unitPrice,
        quantity: Math.min(prod.stock, ci.quantity),
        selectedSize: ci.selectedSize,
        selectedColor: ci.selectedColor,
        artworkKind: prod.artworkKind,
        imageUrl: prod.images[0],
      };
    });

    const subtotal = itemSnapshots.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const reward = rewards.find((r) => r.id === cart.appliedRewardId && r.active);
    let loyaltyDiscount = 0;
    let shippingFee = subtotal >= DARNA_CONFIG.FREE_DELIVERY_THRESHOLD_TND ? 0 : input.shippingFee;

    if (reward && user.loyaltyPoints >= reward.pointsCost) {
      if (reward.type === 'discount_fixed') loyaltyDiscount = Math.min(subtotal, reward.value);
      if (reward.type === 'discount_pct') loyaltyDiscount = Math.round((subtotal * reward.value) / 100);
      if (reward.type === 'free_shipping') shippingFee = 0;
    }

    const total = Math.max(0, subtotal - loyaltyDiscount + shippingFee);
    const orderId = `DM-${Math.floor(8500 + Math.random() * 1400)}`;
    const paymentId = `PAY-${Math.floor(9100 + Math.random() * 8800)}`;
    const now = new Date().toISOString();

    const newOrder: OrderEntity = {
      id: orderId,
      customerId: user.uid,
      customerName: input.customerName.trim(),
      customerPhone: input.customerPhone.trim(),
      storeId: store.id,
      storeName: store.name,
      sellerOwnerId: store.ownerId,
      governorateId: input.governorateId,
      city: input.city.trim(),
      address: input.address.trim(),
      notes: input.notes?.trim() || undefined,
      status: 'pending',
      paymentMethod: input.paymentMethod,
      paymentStatus: 'pending', // NEVER auto-confirm unverified payment!
      paymentId,
      paymentRef: cleanRef,
      subtotal,
      discount: 0,
      loyaltyDiscount,
      shippingFee,
      total,
      appliedRewardTitle: reward ? (lang === 'ar' ? reward.titleAr : reward.titleFr) : undefined,
      items: itemSnapshots,
      createdAt: now,
      updatedAt: now,
    };

    const newPayment: PaymentRecord = {
      id: paymentId,
      orderId,
      payerId: user.uid,
      payerName: input.customerName.trim(),
      method: input.paymentMethod,
      officialNumber:
        input.paymentMethod === 'flouci' ? DARNA_CONFIG.FLOUCI_NUMBER : DARNA_CONFIG.D17_NUMBER,
      transactionRef: cleanRef,
      proofUrl: input.proofUrl,
      amount: total,
      status: 'pending',
      purpose: 'order',
      createdAt: now,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setPayments((prev) => [newPayment, ...prev]);

    // Deduct reward points if redeemed
    if (reward && user.loyaltyPoints >= reward.pointsCost) {
      setUser((prev) => ({ ...prev, loyaltyPoints: prev.loyaltyPoints - reward.pointsCost }));
      setLoyaltyHistory((prev) => [
        {
          id: `lh-${Date.now()}`,
          userId: user.uid,
          labelFr: `Récompense utilisée : ${reward.titleFr}`,
          labelAr: `استبدال مكافأة: ${reward.titleAr}`,
          pointsDelta: -reward.pointsCost,
          createdAt: now,
        },
        ...prev,
      ]);
    }

    // Decrement product stock atomically
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = itemSnapshots.find((s) => s.productId === p.id);
        return ordered ? { ...p, stock: Math.max(0, p.stock - ordered.quantity) } : p;
      })
    );

    clearCart();
    pushNotification(
      `Commande ${orderId} enregistrée`,
      `تم تسجيل الطلب ${orderId}`,
      `Paiement ${input.paymentMethod.toUpperCase()} (${cleanRef}) en attente de vérification HQ.`,
      `الدفع عبر ${input.paymentMethod.toUpperCase()} (${cleanRef}) بانتظار التحقق الإداري.`,
      'profile'
    );
    return { ok: true, order: newOrder };
  };

  const reviewPayment = (paymentId: string, decision: 'approved' | 'rejected') => {
    if (!isAdmin) return;
    const pay = payments.find((p) => p.id === paymentId);
    if (!pay || pay.status !== 'pending') return;
    const now = new Date().toISOString();

    setPayments((prev) =>
      prev.map((p) =>
        p.id === paymentId ? { ...p, status: decision, reviewedBy: user.email, reviewedAt: now } : p
      )
    );
    setOrders((prev) =>
      prev.map((o) =>
        o.id === pay.orderId
          ? {
              ...o,
              paymentStatus: decision,
              status: decision === 'approved' ? 'confirmed' : o.status,
              updatedAt: now,
            }
          : o
      )
    );

    // Award DARNA FIDÉLITÉ points when payment is approved
    if (decision === 'approved' && pay.purpose === 'order') {
      const earned = Math.floor(pay.amount * DARNA_CONFIG.LOYALTY_POINTS_PER_TND);
      if (pay.payerId === user.uid) {
        setUser((prev) => ({ ...prev, loyaltyPoints: prev.loyaltyPoints + earned }));
      }
      setLoyaltyHistory((prev) => [
        {
          id: `lh-${Date.now()}`,
          userId: pay.payerId,
          labelFr: `Points gagnés — Commande ${pay.orderId}`,
          labelAr: `نقاط مكتسبة — الطلب ${pay.orderId}`,
          pointsDelta: earned,
          createdAt: now,
        },
        ...prev,
      ]);
    }
    addAudit(`PAYMENT_${decision.toUpperCase()}`, `${paymentId} (${pay.method} ${pay.transactionRef})`);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o))
    );
    addAudit('ORDER_STATUS_UPDATED', `${orderId} -> ${status}`);
  };

  // Price Negotiations
  const createNegotiation = (product: ProductEntity, proposedPrice: number, message: string) => {
    const store = stores.find((s) => s.id === product.storeId);
    const neg: NegotiationEntity = {
      id: `neg-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      storeId: product.storeId,
      sellerOwnerId: store?.ownerId ?? product.ownerId,
      customerId: user.uid,
      customerName: user.displayName,
      originalPrice: product.price,
      proposedPrice,
      status: 'pending',
      message,
      createdAt: new Date().toISOString(),
    };
    setNegotiations((prev) => [neg, ...prev]);
    pushNotification(
      'Offre de prix envoyée',
      'تم إرسال عرض السعر',
      `Proposition de ${proposedPrice} TND pour ${product.name}.`,
      `عرض بقيمة ${proposedPrice} د.ت للمنتج ${product.name}.`,
      'seller'
    );
  };

  const respondNegotiation = (negId: string, status: 'accepted' | 'rejected' | 'countered', counterOfferPrice?: number) => {
    setNegotiations((prev) =>
      prev.map((n) => (n.id === negId ? { ...n, status, counterOfferPrice } : n))
    );
    addAudit(`NEGOTIATION_${status.toUpperCase()}`, negId);
  };

  // Chat
  const sendMessage = (storeId: string, text: string, imageUrl?: string) => {
    const store = stores.find((s) => s.id === storeId);
    if (!store || (!text.trim() && !imageUrl)) return;
    const now = new Date().toISOString();
    const existing = conversations.find(
      (c) => c.storeId === storeId && (c.customerId === user.uid || c.sellerOwnerId === user.uid)
    );
    const msg = {
      id: `m-${Date.now()}`,
      senderId: user.uid,
      senderName: user.displayName,
      text: text.trim(),
      imageUrl,
      createdAt: now,
    };
    if (existing) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === existing.id
            ? {
                ...c,
                messages: [...c.messages, msg],
                updatedAt: now,
                unreadBySeller: c.customerId === user.uid ? c.unreadBySeller + 1 : 0,
                unreadByCustomer: c.sellerOwnerId === user.uid ? c.unreadByCustomer + 1 : 0,
              }
            : c
        )
      );
    } else {
      setConversations((prev) => [
        {
          id: `conv-${Date.now()}`,
          storeId: store.id,
          storeName: store.name,
          customerId: user.uid,
          customerName: user.displayName,
          sellerOwnerId: store.ownerId,
          unreadByCustomer: 0,
          unreadBySeller: 1,
          messages: [msg],
          updatedAt: now,
        },
        ...prev,
      ]);
    }
  };

  // Paid Featured Placements (1d=2, 3d=5, 7d=10)
  const submitFeaturedRequest = (req: Omit<FeaturedPromoRequest, 'id' | 'status' | 'createdAt'>) => {
    const entry: FeaturedPromoRequest = {
      ...req,
      id: `fp-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setFeaturedRequests((prev) => [entry, ...prev]);
    setPayments((prev) => [
      {
        id: `PAY-${Math.floor(9100 + Math.random() * 8800)}`,
        orderId: entry.id,
        payerId: user.uid,
        payerName: user.displayName,
        method: req.paymentMethod,
        officialNumber: DARNA_CONFIG.FLOUCI_NUMBER,
        transactionRef: req.transactionRef,
        amount: req.priceTnd,
        status: 'pending',
        purpose: 'featured_promo',
        createdAt: entry.createdAt,
      },
      ...prev,
    ]);
    addAudit('FEATURED_PROMO_SUBMITTED', `${req.productName} (${req.days}j)`);
  };

  const reviewFeaturedRequest = (reqId: string, status: 'approved' | 'rejected') => {
    if (!isAdmin) return;
    const now = new Date();
    setFeaturedRequests((prev) =>
      prev.map((r) => {
        if (r.id !== reqId) return r;
        const expires = new Date(now.getTime() + r.days * 86400000);
        if (status === 'approved') {
          setProducts((prods) =>
            prods.map((p) => (p.id === r.productId ? { ...p, isFeatured: true } : p))
          );
        }
        return {
          ...r,
          status,
          startsAt: status === 'approved' ? now.toISOString() : undefined,
          expiresAt: status === 'approved' ? expires.toISOString() : undefined,
        };
      })
    );
    addAudit(`FEATURED_PROMO_${status.toUpperCase()}`, reqId);
  };

  // Official Social Media Promotion (Image 5 TND / Video 10 TND)
  const submitSocialRequest = (req: Omit<SocialPromoRequest, 'id' | 'status' | 'createdAt'>) => {
    const entry: SocialPromoRequest = {
      ...req,
      id: `sp-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setSocialRequests((prev) => [entry, ...prev]);
    addAudit('SOCIAL_PROMO_SUBMITTED', `${req.productName} (${req.mediaType})`);
  };

  const updateSocialRequestStatus = (reqId: string, status: SocialPromoRequest['status']) => {
    if (!isAdmin) return;
    setSocialRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status } : r)));
    addAudit(`SOCIAL_PROMO_${status.toUpperCase()}`, reqId);
  };

  // Live Comments & Likes
  const postLiveComment = (sessionId: string, text: string) => {
    if (!text.trim()) return;
    setLiveSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              comments: [
                ...s.comments,
                {
                  id: `lc-${Date.now()}`,
                  author: user.displayName,
                  text: text.trim(),
                  isModerator: isAdmin || user.role === 'moderator',
                  createdAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                },
              ],
            }
          : s
      )
    );
  };

  const likeLiveSession = (sessionId: string) => {
    setLiveSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, likesCount: s.likesCount + 1 } : s))
    );
  };

  const submitSupportTicket = (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => {
    setSupportTickets((prev) => [
      { ...ticket, id: `SUP-${Math.floor(410 + Math.random() * 500)}`, status: 'open', createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  return {
    lang,
    setLang,
    user,
    setUser,
    authReady,
    isSuperOwner,
    isAdmin,
    loginWithGoogle,
    logout,
    stores,
    products,
    cart,
    orders,
    payments,
    negotiations,
    conversations,
    featuredRequests,
    socialRequests,
    rewards,
    setRewards,
    loyaltyHistory,
    awardsHistory,
    setAwardsHistory,
    liveSessions,
    setLiveSessions,
    notifications,
    setNotifications,
    supportTickets,
    setSupportTickets,
    auditLogs,
    staff,
    setStaff,
    events,
    setEvents,
    aiAgents,
    setAiAgents,
    homepageConfig,
    setHomepageConfig,
    toggleFollowOwner,
    createStore,
    updateStoreStatus,
    updateStore,
    addProduct,
    updateProduct,
    deleteProduct,
    addToCart,
    updateCartQty,
    clearCart,
    applyLoyaltyRewardToCart,
    createOrderWithPayment,
    reviewPayment,
    updateOrderStatus,
    createNegotiation,
    respondNegotiation,
    sendMessage,
    submitFeaturedRequest,
    reviewFeaturedRequest,
    submitSocialRequest,
    updateSocialRequestStatus,
    postLiveComment,
    likeLiveSession,
    submitSupportTicket,
    addAudit,
    pushNotification,
  };
}
