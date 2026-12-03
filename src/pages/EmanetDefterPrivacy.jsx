import { useState, useEffect } from 'react';
import { LazyMotion, m, domAnimation } from 'framer-motion';
import {
  ShieldCheck,
  Database,
  Camera,
  Users,
  Bell,
  FileArchive,
  Trash2,
  Mail,
  Globe,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import BorderGlow from '../components/BorderGlow';

const content = {
  tr: {
    badge: 'Resmi Gizlilik Politikası',
    title: 'EmanetDefteri',
    subtitle:
      'EmanetDefteri (com.khartson.EmanetDefteri), tamamen çevrimdışı (offline-first) çalışan kişisel bir emanet, ödünç eşya ve borç/alacak takip uygulamasıdır. Gizliliğiniz tasarım gereği korunur: verileriniz telefonunuzdan dışarı çıkmaz.',
    updatedLabel: 'Son Güncelleme:',
    updatedDate: '3 Aralık 2026',
    highlights: [
      'Sunucuya veri gönderilmez',
      'Üçüncü taraf reklam veya takip SDK’sı yoktur',
      'Hesap veya üyelik gerektirmez',
      'Tüm veriler yalnızca cihazınızda saklanır',
    ],
    sections: [
      {
        icon: Database,
        title: '1. Toplanan Veriler ve Yerel Depolama',
        body: [
          'EmanetDefteri; uygulama içine girdiğiniz emanet kayıtlarını, borç/alacak tutarlarını, kişi adlarını, telefon numaralarını, notları ve eklediğiniz fotoğrafları yalnızca kendi cihazınızın dahili hafızasındaki yerel SQLite veritabanında (emanet_defteri.db) ve uygulama içi özel klasörde saklar.',
          'Geliştirici (Ali İhsan Çelik) dahil olmak üzere hiçbir kişi, kurum veya uzak sunucu bu verilere erişemez, bunları toplayamaz, okuyamaz veya üçüncü taraflarla paylaşamaz. İzinsiz işletim sistemi yedeklemelerini önlemek amacıyla Android otomatik bulut yedeklemesi (allowBackup="false") kapalı tutulmuştur.',
        ],
      },
      {
        icon: Users,
        title: '2. Rehber İzni (READ_CONTACTS)',
        body: [
          'Uygulama, yalnızca siz yeni bir kayıt eklerken "Rehberden Seç" butonuna dokunduğunuzda rehber erişim izni talep eder.',
          'Bu izin yalnızca seçtiğiniz tekil kişinin adını ve telefon numarasını kayıt formuna otomatik doldurmak amacıyla cihaz üzerinde anlık olarak kullanılır. Rehber listeniz kopyalanmaz, arka planda taranmaz ve hiçbir sunucuya iletilmez.',
        ],
      },
      {
        icon: Camera,
        title: '3. Kamera İzni (CAMERA) ve Fotoğraf Seçimi',
        body: [
          'Emanet verilen veya alınan bir eşyanın görselini kayda eklemek istediğinizde kamera izni veya Android Sistem Fotoğraf Seçicisi (Photo Picker) kullanılır.',
          'Çekilen veya seçilen fotoğraflar internet üzerinden hiçbir yere yüklenmez; yalnızca cihazınızın kendi depolama alanındaki uygulama klasöründe tutulur.',
        ],
      },
      {
        icon: Bell,
        title: '4. Bildirim İzni (POST_NOTIFICATIONS)',
        body: [
          'Süreli veya periyodik emanet kayıtlarınız için belirlediğiniz tarihlerde size hatırlatma gösterebilmek amacıyla yerel bildirim izni kullanılır.',
          'Tüm bildirimler doğrudan cihazınızın işletim sistemi üzerinde yerel olarak planlanır; uzaktan bildirim (push token) servisleri kullanılmaz.',
        ],
      },
      {
        icon: FileArchive,
        title: '5. Yedekleme ve Dışa Aktarım (.zip / .csv)',
        body: [
          'Uygulama içindeki "Tam Yedek Al (.zip)" ve "Excel Tablosu Olarak Paylaş (.csv)" özellikleri yalnızca sizin açık talebinizle cihaz üzerinde yedek dosyası üretir.',
          'Üretilen bu dosyalar otomatik olarak hiçbir bulut hesabına yüklenmez; Android sistem paylaşım menüsü aracılığıyla yalnızca sizin seçtiğiniz hedefe aktarılır.',
        ],
      },
      {
        icon: Trash2,
        title: '6. Veri Saklama Süresi ve Silme Kontrolü',
        body: [
          'Tüm kayıtlar yalnızca cihazınızda tutulduğu için verilerinizin kontrolü tamamen sizdedir. Uygulama içinden herhangi bir kaydı veya fotoğrafı sildiğinizde, ilgili veri ve görsel dosyası cihaz hafızasından kalıcı olarak silinir.',
          'Uygulamayı cihazınızdan kaldırdığınızda (uninstall), uygulama içi veritabanı ve tüm ekli fotoğraflar işletim sistemi tarafından tamamen temizlenir.',
        ],
      },
      {
        icon: Lock,
        title: '7. Çocukların Gizliliği ve Politika Değişiklikleri',
        body: [
          'EmanetDefteri hiçbir yaş grubundan kişisel veri toplamaz veya işlemez. Uygulama özelliklerinde ileride yapılacak güncellemeler doğrultusunda bu gizlilik politikası güncellenebilir ve güncel metin her zaman bu sayfa üzerinden yayınlanır.',
        ],
      },
    ],
    contactTitle: '8. İletişim',
    contactDesc:
      'Bu gizlilik politikası veya EmanetDefteri uygulaması hakkında her türlü soru ve görüşünüz için doğrudan geliştirici ile iletişime geçebilirsiniz:',
    developerLabel: 'Geliştirici:',
  },
  en: {
    badge: 'Official Privacy Policy',
    title: 'EmanetDefteri',
    subtitle:
      'EmanetDefteri (com.khartson.EmanetDefteri) is an offline-first personal lending, borrowed item, and debt/receivable tracker. Privacy by design: your data never leaves your device.',
    updatedLabel: 'Last Updated:',
    updatedDate: 'December 3, 2026',
    highlights: [
      'Zero data sent to external servers',
      'No third-party ad or analytics SDKs',
      'No account or sign-up required',
      '100% local on-device SQLite storage',
    ],
    sections: [
      {
        icon: Database,
        title: '1. Data Collection & Local Storage',
        body: [
          'EmanetDefteri stores all records you create—including item titles, amounts, contact names, phone numbers, notes, and attached photos—exclusively on your device inside a local SQLite database (emanet_defteri.db) and private application directory.',
          'Neither the developer (Ali İhsan Çelik) nor any third party collects, transmits, accesses, or shares your data. Android automatic cloud backup is explicitly disabled (allowBackup="false") to prevent unintended off-device copies.',
        ],
      },
      {
        icon: Users,
        title: '2. Contacts Permission (READ_CONTACTS)',
        body: [
          'The app requests Contacts permission solely when you explicitly tap the "Pick from Contacts" button while creating or editing an entry.',
          'This permission is used strictly on-device to autofill the selected person’s name and phone number. Your address book is never uploaded, synced, or scanned in the background.',
        ],
      },
      {
        icon: Camera,
        title: '3. Camera Permission (CAMERA) & Photo Picker',
        body: [
          'Camera access and the Android System Photo Picker are used only when you choose to capture or attach a photo to an item record.',
          'Photos are never uploaded to the internet; they remain stored locally inside the app’s private document directory on your device.',
        ],
      },
      {
        icon: Bell,
        title: '4. Notifications Permission (POST_NOTIFICATIONS)',
        body: [
          'Notification permission is used solely to trigger local scheduled reminders for due dates set by you.',
          'All reminders are scheduled locally via the operating system; no remote push notification servers or tokens are used.',
        ],
      },
      {
        icon: FileArchive,
        title: '5. User-Initiated Backups (.zip / .csv)',
        body: [
          'The "Full Backup (.zip)" and "Export CSV (.csv)" features generate export files locally on your device only upon your explicit action.',
          'Exported files are shared exclusively with the destination you choose via the native Android share sheet.',
        ],
      },
      {
        icon: Trash2,
        title: '6. Data Retention & Deletion',
        body: [
          'Because all data resides solely on your device, you have full control at all times. Deleting a record inside the app permanently removes both the database entry and its associated local photo files.',
          'Uninstalling EmanetDefteri from your device permanently erases the local database and all stored attachments.',
        ],
      },
      {
        icon: Lock,
        title: '7. Children’s Privacy & Policy Updates',
        body: [
          'EmanetDefteri does not collect personal information from anyone, including children under the age of 13. Any future updates to this Privacy Policy will be published on this page with an updated revision date.',
        ],
      },
    ],
    contactTitle: '8. Contact Us',
    contactDesc:
      'If you have any questions or concerns regarding this Privacy Policy or EmanetDefteri, please contact the developer directly:',
    developerLabel: 'Developer:',
  },
};

export default function EmanetDefterPrivacy() {
  const [lang, setLang] = useState('tr');
  const t = content[lang];

  useEffect(() => {
    document.title =
      lang === 'tr'
        ? 'EmanetDefteri - Gizlilik Politikası | Ali İhsan Çelik'
        : 'EmanetDefteri - Privacy Policy | Ali İhsan Çelik';
  }, [lang]);

  return (
    <div className="w-full h-full overflow-y-auto overflow-x-hidden scroll-smooth bg-[#0f172a] text-gray-200 font-sans">
      <LazyMotion features={domAnimation}>
        {/* Hero Header */}
        <section className="relative w-full pt-32 pb-16 px-6 bg-[#0a0f1d] border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full w-[520px] h-[520px] left-1/2 -translate-x-1/2 -top-24 pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.badge}</span>
              </div>

              {/* Language Switcher */}
              <div className="inline-flex items-center bg-slate-900/80 border border-white/10 rounded-full p-1">
                <button
                  type="button"
                  onClick={() => setLang('tr')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    lang === 'tr'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  Türkçe
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <m.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4"
            >
              {t.title}
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl mb-6"
            >
              {t.subtitle}
            </m.p>

            <div className="text-sm text-gray-400 font-medium mb-8">
              <span>{t.updatedLabel} </span>
              <span className="text-blue-300 font-semibold">{t.updatedDate}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/70 border border-white/10"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-sm font-medium text-gray-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Policy Sections */}
        <section className="max-w-4xl mx-auto px-6 py-16 space-y-6">
          {t.sections.map((section) => {
            const IconComponent = section.icon;
            return (
              <BorderGlow
                key={section.title}
                className="w-full bg-slate-900/80 backdrop-blur-md"
                glowColor="210 100% 60%"
                borderRadius={20}
              >
                <div className="p-6 md:p-8 rounded-2xl bg-slate-900/90">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20">
                      <IconComponent className="w-5 h-5 text-blue-400" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-white">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3 text-gray-400 text-sm md:text-base leading-relaxed">
                    {section.body.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </BorderGlow>
            );
          })}

          {/* Contact Box */}
          <div className="p-6 md:p-8 rounded-2xl bg-[#0a0f1d] border border-white/10 mt-8">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
              {t.contactTitle}
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
              {t.contactDesc}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between pt-4 border-t border-white/10">
              <div className="text-sm text-gray-300">
                <span className="text-gray-500">{t.developerLabel} </span>
                <span className="font-semibold text-white">Ali İhsan Çelik</span>
              </div>

              <a
                href="mailto:ali.taha.celik@gmail.com"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors w-fit"
              >
                <Mail className="w-4 h-4" />
                ali.taha.celik@gmail.com
              </a>
            </div>
          </div>
        </section>
      </LazyMotion>
    </div>
  );
}