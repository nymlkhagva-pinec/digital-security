'use client';

import { useState, useEffect } from 'react';
import { useStorage } from '@/hooks/useStorage';
import { usePasswordStrength } from '@/hooks/usePasswordStrength';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Shield, CheckCircle, AlertCircle, Info, Wrench, Eye, EyeOff, Copy, Check, ExternalLink } from 'lucide-react';

const privacyChecklistItems = [
  { id: '2fa', label: '2FA идэвхжүүлсэн эсэхийг шалгах (Email, Сошал медиа, Банк)', category: 'accounts' },
  { id: 'password_manager', label: 'Нууц үгийн удирдагч ашиглаж байгаа эсэх', category: 'accounts' },
  { id: 'unique_passwords', label: 'Бүх нэр төрлөөр өөр нууц үг ашиглаж байгаа', category: 'accounts' },
  { id: 'privacy_settings', label: 'Сошал медиа нууцлалын тохиргоог шинэчилсэн', category: 'social' },
  { id: 'location_off', label: 'Зорьсон аппуудын байршлын хérésээ цуглуулахыг идэвхжүүлсэн', category: 'device' },
  { id: 'app_permissions', label: 'Аппуудын камера/микрофон/контакт хérésээ шалгасан', category: 'device' },
  { id: 'browser_privacy', label: 'Браузерт трекер блокуулагч / приват режим ашиглаж байгаа', category: 'browser' },
  { id: 'geotag_removed', label: 'Фотоноос геотаг (GPS координат) устгасан', category: 'media' },
  { id: 'backup_encrypted', label: 'Ма чухал мэдээллийг шифрлэгдсэн хадгалсан', category: 'backup' },
  { id: 'phishing_aware', label: 'Фишинг мэйл/СМС-ийг таних чадвартай', category: 'knowledge' },
];

const categories = [
  { id: 'all', label: 'Бүгд' },
  { id: 'accounts', label: 'Нууц үг/Аккаунт' },
  { id: 'social', label: 'Сошал медиа' },
  { id: 'device', label: 'Төхөөрөмж' },
  { id: 'browser', label: 'Браузер' },
  { id: 'media', label: 'Медиа/Фото' },
  { id: 'backup', label: 'Нууцлал/Бэкап' },
  { id: 'knowledge', label: 'Мэдлэг' },
];

const externalLinks = [
  { name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com', description: 'Таны имэйл/нууц үг линклэгдсэн эсэхийг шалгана', icon: Shield },
  { name: 'Mozilla Monitor', url: 'https://monitor.firefox.com', description: 'Мозилаас үүсгэсэн мэдээлэл нуугдлын шалгагч', icon: Shield },
  { name: 'Google Security Checkup', url: 'https://myaccount.google.com/security-checkup', description: 'Гугл аккаунтын аюулгүй байдлыг шалгана', icon: Shield },
  { name: 'PrivacyTools.io', url: 'https://privacytools.io', description: 'Нууцлал хамгаалах хэрэгсэл, VPN, браузер зэрэг', icon: ExternalLink },
  { name: '2FA Directory', url: 'https://2fa.directory', description: 'Юуны 2FA дэмждэг вэ гэдгийг шалгана', icon: ExternalLink },
];

export default function ToolsPage() {
  const { storage, setChecklistItem, markToolUsed, isLoaded } = useStorage();
  const [checklistFilter, setChecklistFilter] = useState<'all' | string>('all');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [copiedTip, setCopiedTip] = useState<string | null>(null);

  const { entropy, crackTime, suggestions, score, label, updatePassword } = usePasswordStrength();

  const checklist = storage.checklist || {};
  const completedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = privacyChecklistItems.length;

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    updatePassword(newPassword);
  };

  useEffect(() => {
    if (password && !storage.toolsUsed?.password_strength) {
      markToolUsed('password_strength');
    }
  }, [password, storage.toolsUsed, markToolUsed]);

  const handleChecklistChange = (id: string, checked: boolean) => {
    setChecklistItem(id, checked);
    if (checked && !storage.toolsUsed?.privacy_checklist) {
      markToolUsed('privacy_checklist');
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTip(label);
    setTimeout(() => setCopiedTip(null), 2000);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const filteredItems = checklistFilter === 'all'
    ? privacyChecklistItems
    : privacyChecklistItems.filter(item => item.category === checklistFilter);

  // Map score (0-4) to color variants
  const scoreColors = ['error', 'error', 'warning', 'info', 'success'] as const;
  const scoreLabels = ['Маш хэвийн', 'Хэвийн', 'Дунд', 'Сайн', 'Хүчтэй'];
  const color = scoreColors[score] || 'error';
  const labelText = scoreLabels[score] || 'Маш хэвийн';

  return (
    <div className="space-y-5 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 sm:gap-3">
          <Wrench className="w-7 h-7 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
          Хэрэгсэл
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Аюулгүй байдал шалгах, нууцлал хамгаалах, мэдээлэл аюулгүй байдлыг сайжруулах хэрэгслүүд
        </p>
      </div>

      {/* Password Strength Tool */}
      <section aria-labelledby="password-tool">
        <Card variant="outlined" padding="lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <CardTitle id="password-tool">Нууц үгийн хүч шалгагч</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">Энтропи, сэргэлтийн хугацаа, зөвлөгөө</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                label="Нууц үгээ энд бичнэ үү (локалханг нь л шалгагдана)"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={handlePasswordChange}
                placeholder="Нууц үгээ оруулна уу..."
                helperText="Таны нууц үг серверт явуулагддаггүй. Зөвхөн браузер дотор шалгагдана."
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[38px] text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                aria-label={showPassword ? 'Нууц үг нуух' : 'Нууц үг харуулах'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {password && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 dark:text-gray-100">Хүч: {labelText}</span>
                    <Badge variant={color} size="sm">
                      {Math.round(entropy)} бит энтропи
                    </Badge>
                  </div>
                  <ProgressBar value={Math.min(100, (entropy / 80) * 100)} color={color as any} showLabel={false} />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Урьдчилан сэргэлтийн оролдлого: <span className="font-mono text-primary">{crackTime}</span>
                  </p>
                </div>

                {suggestions.length > 0 && (
                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                    <p className="font-medium text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
                      <Info className="w-4 h-4 text-info" aria-hidden="true" />
                      Санал болгож буй сайжруулалтууд:
                    </p>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      {suggestions.map((s, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {score >= 4 && (
                  <div className="p-4 rounded-lg bg-success/5 border border-success/20 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-success flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Хүчтэй нууц үг!</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Энэ нууц үгийг ашиглах боломжтой. Гэхдээ бусад хуудаснаар давтаж ашиглахгүй байх.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium text-primary dark:text-primary-light mb-2">💡 Үнэхээр хүчтэй нууц үг үүсгэх арга:</p>
              <ul className="space-y-1">
                <li>• 12+ тэмдэгт, том/жижиг үсэг, тоо, тэмдэгт агуулсан</li>
                <li>• Пасфраз (3-5 санамсаргүй үг) ашиглах: <code className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs font-mono">horse-battery-staple-correct</code></li>
                <li>• Нууц үгийн удирдагч (Bitwarden, 1Password, KeePass) ашиглах</li>
                <li>• Бүх нэр төрлөөр өөр нууц үг ашиглах</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Privacy Checklist */}
      <section aria-labelledby="checklist-tool">
        <Card variant="outlined" padding="lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" aria-hidden="true" />
              </div>
              <div>
                <CardTitle id="checklist-tool">Нууцлалын чек-лист</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">{completedCount} / {totalCount} хэрэг дуусгагдсан</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setChecklistFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    checklistFilter === cat.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredItems.map(item => (
                <label key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklist[item.id] || false}
                    onChange={(e) => handleChecklistChange(item.id, e.target.checked)}
                    className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary focus:ring-2"
                    aria-label={item.label}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">{item.label}</span>
                  {checklist[item.id] && <CheckCircle className="w-5 h-5 text-success" aria-hidden="true" />}
                </label>
              ))}
            </div>

            <ProgressBar value={(completedCount / totalCount) * 100} size="md" showLabel={true} color="success" />
          </CardContent>
        </Card>
      </section>

      {/* Geotag Removal Guide */}
      <section aria-labelledby="geotag-tool">
        <Card variant="outlined" padding="lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Info className="w-5 h-5 text-amber-500" aria-hidden="true" />
              </div>
              <div>
                <CardTitle id="geotag-tool">Геотаг (GPS координат) устгах заавар</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">Фотоноос байршлын мэдээлэл устгах алхмууд</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
                  Android
                </h4>
                <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">1</span> Галери / Фото апп нээнэ</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">2</span> Зураг сонгох → 3 цэг меню → "Мэдээлэл" эсвэл "Details"</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">3</span> "Геотаг устгах" эсвэл "Remove location" товчийг дарна</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">4</span> Камера тохиргоогоос "Байршил хадгалах" сүйрүүлэгч идэвхгүй болгох</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
                  iPhone (iOS)
                </h4>
                <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">1</span> Photos апп → зураг сонгох → i товч эсвэл дээд талын мэдээлэл</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">2</span> "Арилгах" (Remove Location) товчийг дарна</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">3</span> Тохиргоо → Нэвтрэлт & Аюулгүй байдал → Камера → "Тодорхой байршил" идэвхгүй</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">3</span>
                  Windows / Mac
                </h4>
                <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">1</span> Windows: Зураг дээр хойш товч → Ерөнхий → "Устгах" хэсэгт "Экзоф/Гео" чеклэг → "Тайлан үүсгэх" дараах "Устгах"</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">2</span> Mac: Preview → Tools → Show Inspector → GPS таб → "Remove Location Info"</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">3</span> Олон зураг нэг удаар: ExifTool (`exiftool -gps:all= *.jpg`) эсвэл онлайн хэрэгсэл (exif.remove.tools)</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">4</span>
                  Сошал медиада
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">•</span> Facebook, Instagram, Twitter, Telegram — автоматаар EXIF устгадаг (гэхдээ устгагдсаны дараа шалгаж үзнэ үү)</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">•</span> Discord, Messenger — хэзээ ч устгадаггүй, өмнө нь устгаад байх хэрэгтэй</li>
                  <li className="flex gap-2"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">•</span> Email-ээр илгээхэд: "Экзоф мэдээлэл устгах" сонголт шалгана</li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
              <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">⚠️ Санаа зовох зүйлс:</p>
              <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                <li>• Скриншот (скриншот) зургууд геотаг агуулдаггүй (ессөн анхны фотоос хийгдээгүй бол)</li>
                <li>• "Байршил хадгалах" идэвхгүй болгож байсан ч, кейс бэрз камера апп нэмж болохыг шалгана уу</li>
                <li>• Олон зураг нэг удаар устгахдаа: <code className="bg-amber-100 dark:bg-amber-900/30 px-1.5 py-0.5 rounded text-xs font-mono">exiftool -gps:all= *.jpg</code></li>
              </ul>
            </div>

            <Button variant="secondary" onClick={() => { markToolUsed('geotag_guide'); copyToClipboard('exiftool -gps:all= *.jpg', 'ExifTool командаг нүүрлээ'); }} className="w-full sm:w-auto">
              <Copy className="w-4 h-4 mr-2" aria-hidden="true" />
              ExifTool командыг нүүрлэх
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* External Links */}
      <section aria-labelledby="links-tool">
        <Card variant="outlined" padding="lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-blue-500" aria-hidden="true" />
              </div>
              <div>
                <CardTitle id="links-tool">Хэрэгтэй холбоосууд</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">Нууцлал, аюулгүй байдал шалгах албан ёсны хэрэгслүүд</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {externalLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <link.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-gray-100 truncate">{link.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{link.description}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors flex-shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Privacy Notice */}
      <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-primary" aria-hidden="true" />
          Бүх шалгалт таны браузерт болно. Нууц үг, чек-лист, мэдээлэл серверт явуулагддаггүй.
        </p>
      </div>
    </div>
  );
}