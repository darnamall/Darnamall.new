import { Mail, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { DARNA_CONFIG } from '../config/darnaConfig';
import type { Lang, LegalTab, SupportTicket } from '../types/marketplace';

interface LegalPagesViewProps {
  lang: Lang;
  tab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
  onSubmitTicket: (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => void;
}

export function LegalPagesView({ lang, tab, onChangeTab, onSubmitTicket }: LegalPagesViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const tabs: { id: LegalTab; fr: string; ar: string }[] = [
    { id: 'about', fr: 'À propos', ar: 'من نحن' },
    { id: 'privacy', fr: 'Confidentialité', ar: 'الخصوصية' },
    { id: 'terms', fr: 'Conditions', ar: 'الشروط والأحكام' },
    { id: 'contact', fr: 'Contact', ar: 'تواصل معنا' },
    { id: 'support', fr: 'Support', ar: 'الدعم الفني' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    onSubmitTicket({ name, email, subject: subject || 'Support DARNA MALL', message });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSent(true);
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChangeTab(item.id)}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${
              tab === item.id ? 'bg-[#045643] text-white' : 'border border-[#E5E2D9] bg-white text-[#0E1E19]'
            }`}
          >
            {lang === 'ar' ? item.ar : item.fr}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-[#E5E2D9] bg-white p-7 sm:p-10">
        {tab === 'about' && (
          <div className="space-y-4">
            <h1 className="font-display text-2xl font-extrabold text-[#045643]">
              DARNA MALL — {DARNA_CONFIG.SLOGAN}
            </h1>
            <p className="text-sm leading-relaxed text-[#52615C]">
              {lang === 'ar'
                ? 'دارنا مول هو مركز تسوق رقمي تونسي يجمع المشاريع المنزلية، الحرفيين، المطابخ المنزلية، مصممي الأزياء والمتاجر الموثوقة في منصة واحدة.'
                : 'DARNA MALL est un centre commercial digital tunisien réunissant créateurs, artisans, traiteurs, boutiques locales et clients au sein d’une même expérience sociale et sécurisée.'}
            </p>
          </div>
        )}

        {tab === 'privacy' && (
          <div className="space-y-4">
            <h1 className="font-display text-2xl font-extrabold text-[#0E1E19]">
              {lang === 'ar' ? 'سياسة الخصوصية' : 'Politique de confidentialité'}
            </h1>
            <p className="text-sm leading-relaxed text-[#52615C]">
              {lang === 'ar'
                ? `يتم عزل بياناتك الشخصية (الهاتف، العنوان والبريد الإلكتروني) وحمايتها وفق قواعد أمان صارمة. لأي طلب حذف أو تعديل بيانات، راسلنا على ${DARNA_CONFIG.CONTACT_EMAIL}.`
                : `Vos données personnelles (téléphone, adresse, e-mail) sont isolées et protégées. Pour toute demande relative à vos données, contactez ${DARNA_CONFIG.CONTACT_EMAIL}.`}
            </p>
          </div>
        )}

        {tab === 'terms' && (
          <div className="space-y-4">
            <h1 className="font-display text-2xl font-extrabold text-[#0E1E19]">
              {lang === 'ar' ? 'الشروط والأحكام' : 'Conditions générales'}
            </h1>
            <ul className="list-disc space-y-2 ps-5 text-sm text-[#52615C]">
              <li>
                {lang === 'ar'
                  ? 'كل سلة تسوق تضم منتجات من متجر واحد فقط لضمان دقة التوصيل.'
                  : 'Chaque panier ne peut contenir des produits que d’une seule boutique.'}
              </li>
              <li>
                {lang === 'ar'
                  ? `الدفعات عبر Flouci و D17 تتم حصرياً إلى الرقم الرسمي ${DARNA_CONFIG.FLOUCI_NUMBER} وتخضع للتحقق الإداري.`
                  : `Les paiements Flouci et D17 s’effectuent exclusivement vers le numéro officiel ${DARNA_CONFIG.FLOUCI_NUMBER} et sont validés après vérification.`}
              </li>
              <li>
                {lang === 'ar'
                  ? `التواصل الرسمي: ${DARNA_CONFIG.CONTACT_EMAIL}`
                  : `Contact officiel : ${DARNA_CONFIG.CONTACT_EMAIL}`}
              </li>
            </ul>
          </div>
        )}

        {(tab === 'contact' || tab === 'support') && (
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#0E1E19]">
              {tab === 'contact' ? (lang === 'ar' ? 'تواصل معنا' : 'Contact officiel') : (lang === 'ar' ? 'الدعم الفني' : 'Support client')}
            </h1>
            <div className="mt-4 flex flex-wrap gap-4 rounded-2xl bg-[#F4F2EC] p-4 text-sm">
              <span className="inline-flex items-center gap-2 font-bold text-[#045643]">
                <Mail className="h-4 w-4" /> {DARNA_CONFIG.CONTACT_EMAIL}
              </span>
              <span className="inline-flex items-center gap-2 font-bold text-[#0E1E19] tabular-nums">
                <ShieldCheck className="h-4 w-4 text-[#C9A24B]" /> Flouci / D17 : {DARNA_CONFIG.FLOUCI_NUMBER}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={lang === 'ar' ? 'الاسم' : 'Nom'} className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="h-10 rounded-lg border border-[#E5E2D9] px-3 text-sm" />
              </div>
              <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={lang === 'ar' ? 'الموضوع' : 'Sujet'} className="h-10 w-full rounded-lg border border-[#E5E2D9] px-3 text-sm" />
              <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={lang === 'ar' ? 'رسالتك...' : 'Votre message...'} className="w-full rounded-lg border border-[#E5E2D9] p-3 text-sm" />
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#045643] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#02382B]">
                <Send className="h-4 w-4" />
                <span>{lang === 'ar' ? 'إرسال الرسالة' : 'Envoyer'}</span>
              </button>
              {sent && (
                <p className="text-xs font-bold text-[#045643]">
                  {lang === 'ar' ? 'تم استلام رسالتك بنجاح.' : 'Votre demande a bien été transmise au support.'}
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
