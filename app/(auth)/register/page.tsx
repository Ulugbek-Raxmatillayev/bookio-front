'use client';
export const dynamic = 'force-dynamic';

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Building2, Check, Eye, EyeOff,
  ImagePlus, Lock, Phone, Store, UserRound, Sparkles
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { getDashboardPath, saveAuthSession } from '@/libs/authRoutes';
import { register, requestToCheckPhone, requestToCreateOrganization } from '@/services/auth.service';
import { showToast } from 'nextjs-toast-notify';
import { AnyARecord } from 'node:dns';

type Role = 'user' | 'partner' | null;
type OrgType = 'stadium' | 'restaurant' | 'hotel' | 'dental' | 'beauty' | 'entertainment';

const PHONE_PREFIX = '+998';
const ORG_TYPES: Array<{ id: OrgType; icon: string }> = [
  { id: 'stadium', icon: '⚽' },
  { id: 'restaurant', icon: '🍽️' },
  { id: 'hotel', icon: '🏨' },
  { id: 'dental', icon: '🦷' },
  { id: 'beauty', icon: '💄' },
  { id: 'entertainment', icon: '🎤' },
];

export default function RegisterPage() {
  const t = useTranslations('Auth');
  const router = useRouter();

  // State
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<Role>(null);
  const [selectedOrgTypes, setSelectedOrgTypes] = useState<OrgType[]>([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [name, setName] = useState('');
  const [managerFullName, setManagerFullName] = useState('');
  const [phone, setPhone] = useState(PHONE_PREFIX);
  const [description, setDescription] = useState('');
  const [descriptionRu, setDescriptionRu] = useState('');
  const [ceoCode, setCeoCode] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Step va rolga qarab sozlamalar
  const steps = role === 'partner'
    ? [t('roleStep'), t('typeStep'), t('detailsStep'), t('verifyStep')]
    : [t('roleStep'), t('phoneStep'), t('verifyStep'), t('detailsStep')];
  const accent = role === 'partner' ? '#27AE60' : '#2B7AEC';
  const totalSteps = steps.length;

  // Telefon raqamni formatlash
  const updatePhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    const suffix = digits.startsWith('998') ? digits.slice(3) : digits;
    setPhone(`${PHONE_PREFIX}${suffix.slice(0, 9)}`);
    setError('');
  };
  const phoneIsValid = phone.replace(/\D/g, '').replace(/^998/, '').length === 9;
  const formatPhoneNumber = (value: string) => value.replace(/\D/g, '').replace(/^\+/, '');

  // Rol tanlash
  const selectRole = (nextRole: Exclude<Role, null>) => {
    setRole(nextRole);
    setStep(1);
    setError('');
  };
 const checkPhone = async (): Promise<boolean> => {
  try {
    setLoading(true);

    const formattedPhone = formatPhoneNumber(phone);

    const { data } = await requestToCheckPhone({
      phone_number: phone,
      role: role
    });

    if (data.available === false) {
      setError("Bu telefon raqam avval ro'yxatdan o'tgan.");
      showToast.error("Bu telefon raqam avval ro'yxatdan o'tgan.");
      return false;
    }

    setError("");
    return true;
  } catch (err: any) {
    showToast.error(err.response?.data?.message || "Telefonni tekshirishda xatolik.");
    return false;
  } finally {
    setLoading(false);
  }
};
  // Oldingi / keyingi qadam
  const next = async() => {
    if (!role) return;
   if (role === "user" && step === 2) {
    if (!phoneIsValid) {
      setError(t("phoneRequired"));
      return;
    }

    const success = await checkPhone();

    if (!success) return;

    setStep(3);
    return;
  }

  if (role === "partner" && step === 3) {
    if (!phoneIsValid) {
      setError(t("phoneRequired"));
      return;
    }

    const success = await checkPhone();

    if (!success) return;

    setStep(4);
    return;
  }
    if (role === 'user' && step === 3 && verificationCode !== '123456') return setError(t('verificationFailed'));
    if (step < totalSteps) {
      setError('');
      setStep((current) => current + 1);
    } else {
      void submit();
    }
  };
  const back = () => {
    if (step > 1) {
      setError('');
      setStep((current) => current - 1);
    } else {
      router.push('/login');
    }
  };

  // ---- Asosiy submit ----
  // RegisterPage dagi submit funksiyasining o‘zgartirilgan qismi:

  const submit = async () => {
    if (!role) return;
    setLoading(true);
    setError('');

    try {
      const formattedPhone = formatPhoneNumber(phone);
      //phone_check

      if (role === 'user') {
        // User – autentifikatsiya qilinadi
        const response = await register('/user-accounts/', {
          name: name,
          recentQueries: [],
          liked: [],
          profile_image: "null.jpg",
          phone_number: formattedPhone
        });
        localStorage.setItem('data', JSON.stringify(response.data));
        saveAuthSession(role); // ✅ User auth
        router.push("/login");
        return;
      }

      // Organization (partner)
      await requestToCreateOrganization({
        purpose: 'create',
        type: 'partner',
        json_list: [
          {
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            phone_number: formattedPhone,
            organizations: selectedOrgTypes.map((organizationType) => ({
              name: name.trim(),
              description: description.trim(),
              description_ru: descriptionRu.trim(),
              phone_number: formattedPhone,
              manager_full_name: managerFullName.trim(),
              ceo_code: ceoCode.trim(),
              login: login.trim(),
              password,
              organization_type: organizationType,
            })),
          },
        ],
      });

      // Partner – faqat pending status va login/parol saqlanadi, auth EMAS!
      localStorage.setItem('partnerStatus', 'pending');
      localStorage.setItem('partnerLogin', login.trim());
      localStorage.setItem('partnerPassword', password);
      // saveAuthSession(role) – bu qatorni olib tashladik!

      router.push('/bussiness/proccess');
      showToast.success('Registered Successfully.')
    } catch (requestError: any) {
      showToast.error(requestError.message || "Error to register")
    } finally {
      setLoading(false);
    }
  };

  //check phone 

 
  // Rasm yuklash
  const chooseImage = (file: File | null) => {
    if (!file) return setProfileImage('');
    const reader = new FileReader();
    reader.onload = () => setProfileImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  // Tugma holati
  const disabled =
    !role ||
    loading ||
    (step === 2 && role === 'partner' && selectedOrgTypes.length === 0) ||
    (step === 4 && role === 'user' && !name.trim()) ||
    (step === 3 && role === 'partner' &&
      (!firstName.trim() || !lastName.trim() || !name.trim() || !managerFullName.trim() ||
        !phoneIsValid || !ceoCode.trim() || !login.trim() || !password || !description.trim() || !descriptionRu.trim()));

  // ---- Render ----
  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8"
      style={{ background: 'linear-gradient(135deg, #1A3A6B 0%, #2B7AEC 50%, #1A3A6B 100%)' }}
    >
      {/* Dekorativ fon */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400 opacity-15 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-sky-300 opacity-15 blur-3xl" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[560px] rounded-3xl bg-white p-7 shadow-2xl sm:p-10"
      >
        {/* Logo */}
        <Link
          href="/"
          className="group mb-7 flex w-fit items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-indigo-600 text-lg font-bold text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            B
          </span>
          <span className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-slate-900">
              Book.<span className="text-[#60A5FA]">io</span>
            </span>
            <span className="block text-xs text-slate-500">Universal Booking</span>
          </span>
        </Link>

        {/* Progress */}
        <Progress current={step} steps={steps} accent={accent} />

        {/* Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${role}-${step}`}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
          >
            {step === 1 && (
              <RoleStep t={t} role={role} selectRole={selectRole} />
            )}

            {step === 2 && role === 'user' && (
              <FormStep title={t('enterPhone')} description={t('phoneDescription')}>
                <TextInput
                  icon={<Phone size={18} />}
                  type="tel"
                  placeholder={t('phone')}
                  value={phone}
                  onChange={updatePhone}
                  maxLength={13}
                  autoComplete="tel"
                />
              </FormStep>
            )}

            {step === 3 && role === 'user' && (
              <FormStep title={t('verifyPhone')} description={t('verificationDescription', { phone })}>
                <TextInput
                  icon={<Lock size={18} />}
                  placeholder={t('verificationCode')}
                  value={verificationCode}
                  onChange={(value) => {
                    setVerificationCode(value.replace(/\D/g, '').slice(0, 6));
                    setError('');
                  }}
                  maxLength={6}
                  inputMode="numeric"
                />
              </FormStep>
            )}

            {step === 4 && role === 'user' && (
              <FormStep title={t('completeProfile')} description={t('profileDescription')}>
                <TextInput
                  icon={<UserRound size={18} />}
                  placeholder={t('fullName')}
                  value={name}
                  onChange={setName}
                  autoComplete="name"
                />
                <ImageInput
                  label={t('profileImage')}
                  value={profileImage}
                  onChange={chooseImage}
                />
              </FormStep>
            )}

            {step === 2 && role === 'partner' && (
              <OrganizationTypes
                t={t}
                selected={selectedOrgTypes}
                toggle={(id) =>
                  setSelectedOrgTypes((items) =>
                    items.includes(id)
                      ? items.filter((item) => item !== id)
                      : [...items, id]
                  )
                }
              />
            )}

            {step === 3 && role === 'partner' && (
              <FormStep title={t('businessDetails')} description={t('businessDetailsDescription')}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextInput
                    icon={<UserRound size={18} />}
                    placeholder={t('firstName')}
                    value={firstName}
                    onChange={setFirstName}
                    autoComplete="given-name"
                  />
                  <TextInput
                    icon={<UserRound size={18} />}
                    placeholder={t('lastName')}
                    value={lastName}
                    onChange={setLastName}
                    autoComplete="family-name"
                  />
                  <TextInput
                    icon={<Building2 size={18} />}
                    placeholder={t('organizationName')}
                    value={name}
                    onChange={setName}
                  />
                  <TextInput
                    icon={<UserRound size={18} />}
                    placeholder={t('managerName')}
                    value={managerFullName}
                    onChange={setManagerFullName}
                  />
                  <TextInput
                    icon={<Phone size={18} />}
                    type="tel"
                    placeholder={t('phone')}
                    value={phone}
                    onChange={updatePhone}
                    maxLength={13}
                  />
                  <TextInput
                    icon={<Lock size={18} />}
                    placeholder={t('ceoCode')}
                    value={ceoCode}
                    onChange={setCeoCode}
                  />
                  <TextInput
                    icon={<UserRound size={18} />}
                    placeholder={t('login')}
                    value={login}
                    onChange={setLogin}
                  />
                  <TextInput
                    icon={<Lock size={18} />}
                    placeholder={t('password')}
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={setPassword}
                    rightElement={
                      <button
                        type="button"
                        aria-label={t('password')}
                        onClick={() => setShowPassword((value) => !value)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    }
                  />
                </div>
                <TextArea
                  placeholder={t('descriptionUz')}
                  value={description}
                  onChange={setDescription}
                />
                <TextArea
                  placeholder={t('descriptionRu')}
                  value={descriptionRu}
                  onChange={setDescriptionRu}
                />
              </FormStep>
            )}

            {step === 4 && role === 'partner' && (
              <FormStep title={t('organizationReview')} description={t('organizationReviewDescription')}>
                <div className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800">
                  <span className="mb-2 flex items-center gap-2 font-semibold">
                    <Check size={17} /> {t('readyToRegister')}
                  </span>
                  {t('organizationReviewNote')}
                </div>
              </FormStep>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Xatolik */}
        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Tugmalar */}
        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={back}
            className="flex h-12 shrink-0 items-center gap-2 rounded-xl border-2 border-slate-200 px-4 text-sm font-semibold text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">{t('back')}</span>
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            onClick={next}
            disabled={disabled}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl font-semibold text-white shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: accent, boxShadow: `0 7px 20px ${accent}55` }}
          >
            {loading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                {step === totalSteps ? t('createAccount') : role === 'user' && step === 3 ? t('verify') : t('continue')}
                <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </div>

        {/* Login link */}
        <p className="mt-7 text-center text-sm text-slate-500">
          {t('loginPrompt')}{' '}
          <button
            type="button"
            onClick={() => router.push('/login')}
            className="font-semibold text-[#2B7AEC] transition-opacity hover:opacity-75"
          >
            {t('signIn')}
          </button>
        </p>
      </motion.section>
    </main>
  );
}

// ---- Yordamchi komponentlar ----
function Progress({
  current,
  steps,
  accent,
}: {
  current: number;
  steps: string[];
  accent: string;
}) {
  return (
    <div className="mb-7">
      <div className="flex items-start justify-between">
        {steps.map((label, index) => (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{
                  background: index + 1 <= current ? accent : '#E2E8F0',
                  color: index + 1 <= current ? '#fff' : '#64748B',
                }}
              >
                {index + 1 < current ? <Check size={15} /> : index + 1}
              </span>
              <span className="hidden text-xs font-medium text-slate-500 sm:block">
                {label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <span
                className="mx-2 mt-[-16px] h-0.5 flex-1"
                style={{ background: index + 1 < current ? accent : '#E2E8F0' }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          animate={{ width: `${((current - 1) / (steps.length - 1)) * 100}%` }}
          className="h-full rounded-full"
          style={{ background: accent }}
        />
      </div>
    </div>
  );
}

function RoleStep({
  t,
  role,
  selectRole,
}: {
  t: ReturnType<typeof useTranslations>;
  role: Role;
  selectRole: (role: Exclude<Role, null>) => void;
}) {
  const roles = [
    {
      id: 'user' as const,
      title: t('user'),
      description: t('registerUserDescription'),
      icon: UserRound,
      accent: '#2B7AEC',
    },
    {
      id: 'partner' as const,
      title: t('organization'),
      description: t('organizationDescription'),
      icon: Store,
      accent: '#27AE60',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#1A3A6B]">{t('createYourAccount')}</h1>
      <p className="mt-2 text-base text-slate-500">{t('registerRoleDescription')}</p>
      <div className="mt-7 space-y-3">
        {roles.map(({ id, title, description, icon: Icon, accent }) => (
          <motion.button
            key={id}
            type="button"
            whileHover={{ x: 5, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => selectRole(id)}
            className="group flex w-full items-center gap-4 rounded-2xl border-2 border-slate-100 p-4 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/50"
          >
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
              style={{ background: accent }}
            >
              <Icon size={23} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-slate-800">{title}</span>
              <span className="mt-0.5 block text-sm text-slate-500">{description}</span>
            </span>
            {role === id ? (
              <Check className="text-emerald-500" size={20} />
            ) : (
              <ArrowRight className="text-slate-300 transition-transform group-hover:translate-x-1" size={20} />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function FormStep({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#1A3A6B]">{title}</h1>
      <p className="mt-2 text-base text-slate-500">{description}</p>
      <div className="mt-7 space-y-4">{children}</div>
    </div>
  );
}

function OrganizationTypes({
  t,
  selected,
  toggle,
}: {
  t: ReturnType<typeof useTranslations>;
  selected: OrgType[];
  toggle: (id: OrgType) => void;
}) {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#1A3A6B]">{t('organizationType')}</h1>
      <p className="mt-2 text-base text-slate-500">{t('organizationTypeDescription')}</p>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ORG_TYPES.map(({ id, icon }) => {
          const active = selected.includes(id);
          return (
            <motion.button
              key={id}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggle(id)}
              className="relative flex min-h-28 flex-col items-center justify-center rounded-2xl border-2 p-3 text-center"
              style={{
                borderColor: active ? '#27AE60' : '#E2E8F0',
                background: active ? '#F0FDF4' : '#fff',
              }}
            >
              <span className="text-3xl">{icon}</span>
              <span
                className="mt-2 text-sm font-semibold"
                style={{ color: active ? '#15803D' : '#334155' }}
              >
                {t(`orgTypes.${id}`)}
              </span>
              {active && (
                <span className="absolute right-2 top-2 text-emerald-600">
                  <Check size={16} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function TextInput({
  icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  rightElement,
  maxLength,
  autoComplete,
  inputMode,
}: {
  icon: React.ReactNode;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  rightElement?: React.ReactNode;
  maxLength?: number;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
}) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
        {icon}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={maxLength}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="h-12 w-full rounded-xl border-2 border-slate-200 bg-white py-2 pl-11 pr-11 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#2B7AEC] focus:ring-4 focus:ring-blue-100"
      />
      {rightElement && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2">{rightElement}</span>
      )}
    </div>
  );
}

function TextArea({
  placeholder,
  value,
  onChange,
}: {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <textarea
      rows={3}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full resize-y rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#2B7AEC] focus:ring-4 focus:ring-blue-100"
    />
  );
}

function ImageInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (file: File | null) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">{label}</label>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-200 p-3 text-sm text-slate-500 transition-colors hover:border-blue-300 hover:bg-blue-50/50">
        <ImagePlus size={20} className="text-[#2B7AEC]" />
        <span className="truncate">{value ? label : 'JPG, PNG yoki WEBP'}</span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        />
      </label>
      {value && (
        <Image
          src={value}
          alt={label}
          width={80}
          height={80}
          unoptimized
          className="mt-3 h-20 w-20 rounded-xl object-cover"
        />
      )}
    </div>
  );
}