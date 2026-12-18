import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  X,
  Globe,
  Check,
  Sparkles,
  Workflow,
  TrendingUp,
  BookOpen,
  Users,
  Search,
  ChevronLeft,
  Lock,
} from 'lucide-react';

type RegionId = 'africa' | 'north-america' | 'south-america' | 'europe' | 'asia' | 'other';

interface CountryOption {
  name: string;
  region: RegionId;
  regionLabel: string;
}

const SELAR_URL = 'https://selar.com/l10f11845u';
const GUMROAD_URL = 'https://blessingay.gumroad.com/l/msgke';

const QUICK_REGIONS: { id: RegionId; label: string; sublabel: string; platform: 'selar' | 'gumroad' }[] = [
  { id: 'africa', label: 'Africa', sublabel: 'Nigeria, Ghana, Kenya, SA & more', platform: 'selar' },
  { id: 'europe', label: 'Europe', sublabel: 'UK, Germany, France & more', platform: 'gumroad' },
  { id: 'north-america', label: 'North America', sublabel: 'USA, Canada, Mexico & more', platform: 'gumroad' },
  { id: 'south-america', label: 'South America', sublabel: 'Brazil, Argentina, Colombia & more', platform: 'gumroad' },
  { id: 'asia', label: 'Asia', sublabel: 'India, UAE, Philippines, Japan & more', platform: 'gumroad' },
  { id: 'other', label: 'Australia & Oceania', sublabel: 'Australia, New Zealand & global', platform: 'gumroad' },
];

const AFRICA_COUNTRIES = [
  'Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi',
  'Cabo Verde', 'Cameroon', 'Central African Republic', 'Chad', 'Comoros',
  'Congo', 'DR Congo', "Côte d'Ivoire", 'Djibouti', 'Egypt', 'Equatorial Guinea',
  'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea',
  'Guinea-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar',
  'Malawi', 'Mali', 'Mauritania', 'Mauritius', 'Morocco', 'Mozambique',
  'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'São Tomé and Príncipe', 'Senegal',
  'Seychelles', 'Sierra Leone', 'Somalia', 'South Africa', 'South Sudan',
  'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe',
];

const NORTH_AMERICA_COUNTRIES = [
  'Antigua and Barbuda', 'Bahamas', 'Barbados', 'Belize', 'Canada',
  'Costa Rica', 'Cuba', 'Dominica', 'Dominican Republic', 'El Salvador',
  'Grenada', 'Guatemala', 'Haiti', 'Honduras', 'Jamaica', 'Mexico',
  'Nicaragua', 'Panama', 'Saint Kitts and Nevis', 'Saint Lucia',
  'Saint Vincent and the Grenadines', 'Trinidad and Tobago', 'United States',
];

const SOUTH_AMERICA_COUNTRIES = [
  'Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador',
  'Guyana', 'Paraguay', 'Peru', 'Suriname', 'Uruguay', 'Venezuela',
];

const EUROPE_COUNTRIES = [
  'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina',
  'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland',
  'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland', 'Italy',
  'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Moldova',
  'Monaco', 'Montenegro', 'Netherlands', 'North Macedonia', 'Norway', 'Poland',
  'Portugal', 'Romania', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden',
  'Switzerland', 'Ukraine', 'United Kingdom',
];

const ASIA_COUNTRIES = [
  'Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan',
  'Brunei', 'Cambodia', 'China', 'Georgia', 'India', 'Indonesia', 'Iran',
  'Iraq', 'Israel', 'Japan', 'Jordan', 'Kazakhstan', 'Kuwait', 'Kyrgyzstan',
  'Laos', 'Lebanon', 'Malaysia', 'Maldives', 'Mongolia', 'Myanmar', 'Nepal',
  'Oman', 'Pakistan', 'Palestine', 'Philippines', 'Qatar', 'Saudi Arabia',
  'Singapore', 'South Korea', 'Sri Lanka', 'Syria', 'Taiwan', 'Tajikistan',
  'Thailand', 'Timor-Leste', 'Turkey', 'Turkmenistan', 'United Arab Emirates',
  'Uzbekistan', 'Vietnam', 'Yemen',
];

const OTHER_COUNTRIES = ['Australia', 'Fiji', 'New Zealand', 'Papua New Guinea', 'Samoa'];

const ALL_COUNTRIES: CountryOption[] = [
  ...AFRICA_COUNTRIES.map((name) => ({ name, region: 'africa' as RegionId, regionLabel: 'Africa' })),
  ...NORTH_AMERICA_COUNTRIES.map((name) => ({ name, region: 'north-america' as RegionId, regionLabel: 'North America' })),
  ...SOUTH_AMERICA_COUNTRIES.map((name) => ({ name, region: 'south-america' as RegionId, regionLabel: 'South America' })),
  ...EUROPE_COUNTRIES.map((name) => ({ name, region: 'europe' as RegionId, regionLabel: 'Europe' })),
  ...ASIA_COUNTRIES.map((name) => ({ name, region: 'asia' as RegionId, regionLabel: 'Asia' })),
  ...OTHER_COUNTRIES.map((name) => ({ name, region: 'other' as RegionId, regionLabel: 'Oceania / Global' })),
].sort((a, b) => a.name.localeCompare(b.name));

const BENEFITS = [
  {
    icon: Sparkles,
    title: 'Daily AI Video Prompts',
    desc: 'Fresh, high-quality prompts dropped daily for content, brands, and viral creativity.',
  },
  {
    icon: Workflow,
    title: 'Viral AI Workflows',
    desc: 'Step-by-step systems and production pipelines to turn ideas into results fast.',
  },
  {
    icon: TrendingUp,
    title: 'Trending AI Content',
    desc: 'Stay ahead with daily trends, viral concepts, and winning content strategies.',
  },
  {
    icon: BookOpen,
    title: 'Tutorials & Resources',
    desc: 'Tools, guides, and practical templates to sharpen your creative execution.',
  },
  {
    icon: Users,
    title: 'Private Creator Network',
    desc: 'Connect, learn, share wins, and grow alongside serious creators.',
  },
];

interface CommunitySectionProps {
  onScrollToTop: () => void;
}

export function CommunitySection({ onScrollToTop }: CommunitySectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selection, setSelection] = useState<{ label: string; region: RegionId } | null>(null);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.regionLabel.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  // Close on Escape and lock body scroll while modal is open
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const openModal = () => {
    setSelection(null);
    setSearchQuery('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const isAfrica = selection?.region === 'africa';
  const recommendedUrl = isAfrica ? SELAR_URL : GUMROAD_URL;
  const recommendedPlatform = isAfrica ? 'Selar' : 'Gumroad';

  return (
    <>
      <section
        id="community"
        className="w-full py-20 sm:py-32 relative border-t border-black/15 bg-[#B47309] text-black z-10 px-4 sm:px-12 [content-visibility:auto] [contain-intrinsic-size:950px]"
      >
        <div className="w-full max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-10 sm:mb-16 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs font-black tracking-widest uppercase bg-black text-[#B47309] px-3.5 py-1 rounded-full">
              PRIVATE COMMUNITY
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest uppercase text-black/75">
              <Lock className="w-3.5 h-3.5" />
              Paid Access — Serious Creators Only
            </span>
          </div>

          {/* Main 2-Column Editorial Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
            {/* Left Column: Intro Copy, Benefits & Big Black Join Button */}
            <div className="md:col-span-7 flex flex-col space-y-6 select-text">
              <div className="space-y-3">
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.02] text-black">
                  Daily AI Prompts{' '}
                  <span className="font-serif italic font-normal lowercase tracking-normal text-white drop-shadow-[0_1px_0_rgba(0,0,0,0.45)]">
                    &amp;
                  </span>{' '}
                  Workflow Community
                </h2>
                <p className="font-sans text-sm sm:text-base text-black/90 font-semibold leading-relaxed max-w-xl">
                  Join my private paid community built for creators, solopreneurs, and freelancers who want to master viral AI workflows, get daily access to proven AI video prompts, and turn creativity into profitable skills.
                </p>
              </div>

              {/* Concise What You'll Get List */}
              <ul className="space-y-3.5 pt-2">
                {BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span className="shrink-0 w-9 h-9 rounded-full bg-black text-[#B47309] flex items-center justify-center mt-0.5 shadow-sm">
                        <Icon className="w-4 h-4 stroke-[2.2]" />
                      </span>
                      <div className="space-y-0.5">
                        <h3 className="font-sans text-xs sm:text-sm font-extrabold uppercase tracking-wide text-black">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs sm:text-[13px] font-medium text-black/80 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Big Black Join Button */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={openModal}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-black text-[#B47309] hover:text-white rounded-2xl text-sm sm:text-base font-black uppercase tracking-widest border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,0.22)] hover:shadow-[3px_3px_0_0_rgba(0,0,0,0.3)] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer"
                >
                  <span>JOIN THE COMMUNITY</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-black/65">
                Learn. Create. Monetize. — Worldwide Checkout Available
              </p>
            </div>

            {/* Right Column: Official Community Flyer in Crisp Offset Black Frame */}
            <div className="md:col-span-5 relative w-full max-w-[380px] mx-auto md:max-w-none group">
              <div className="absolute inset-0 bg-black translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-2xl transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border-2 border-black bg-[#121212] shadow-xl">
                <img
                  src="/community-flyer.jpg"
                  alt="Blessing Ay Daily AI Prompts and Workflow Community"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-5 flex items-center justify-between font-mono text-[10px] font-bold text-black/80">
                <span>BLESSING AY COMMUNITY</span>
                <span>MASTER AI. GET PAID.</span>
              </div>
            </div>
          </div>

          {/* Section Footer */}
          <div className="mt-24 pt-8 border-t border-black/15 flex items-center justify-between font-mono text-[10px] font-bold text-black/60">
            <span>SCROLL TO TOP</span>
            <button
              type="button"
              onClick={onScrollToTop}
              className="px-4 py-2 bg-black text-[#B47309] rounded-full uppercase tracking-wider hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              UP ▲
            </button>
          </div>
        </div>
      </section>

      {/* Country / Region Selection Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="country-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#111111] text-white border-2 border-[#B47309] rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/10">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#E5A910]">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Join the Community</span>
                  </div>
                  <h3
                    id="country-modal-title"
                    className="font-sans text-lg sm:text-xl font-black uppercase tracking-tight text-white"
                  >
                    {selection ? `Recommended for ${selection.label}` : 'What country are you from?'}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400">
                    {selection
                      ? `We matched you with the checkout platform that supports ${selection.label}.`
                      : 'Select your country or region so we can send you to the payment platform supported in your area.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="shrink-0 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-6">
                {!selection ? (
                  <div className="space-y-5">
                    {/* Search Your Country */}
                    <div className="relative">
                      <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Type your country (e.g. Nigeria, USA, UK, Brazil, India)..."
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/15 focus:border-[#E5A910] rounded-xl text-sm text-white placeholder:text-neutral-500 outline-none transition-colors"
                      />
                    </div>

                    {/* Search Results */}
                    {searchQuery.trim().length > 0 ? (
                      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                        {filteredCountries.length > 0 ? (
                          filteredCountries.map((country) => (
                            <button
                              key={country.name}
                              type="button"
                              onClick={() =>
                                setSelection({ label: country.name, region: country.region })
                              }
                              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-[#B47309] hover:text-black border border-white/10 transition-all cursor-pointer text-left group"
                            >
                              <div>
                                <div className="font-sans text-sm font-bold">{country.name}</div>
                                <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-black/75">
                                  {country.regionLabel}
                                </div>
                              </div>
                              <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/40 text-[#E5A910] group-hover:bg-black group-hover:text-[#B47309]">
                                {country.region === 'africa' ? 'Selar' : 'Gumroad'}
                              </span>
                            </button>
                          ))
                        ) : (
                          <div className="text-center py-6 space-y-2">
                            <p className="text-xs text-neutral-400">
                              No exact match found. Pick your region below:
                            </p>
                            <button
                              type="button"
                              onClick={() => setSearchQuery('')}
                              className="text-xs font-mono font-bold uppercase tracking-widest text-[#E5A910] hover:underline cursor-pointer"
                            >
                              Show all regions
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Quick Region Grid */
                      <div className="space-y-2.5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                          Or choose your region
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {QUICK_REGIONS.map((region) => (
                            <button
                              key={region.id}
                              type="button"
                              onClick={() =>
                                setSelection({ label: region.label, region: region.id })
                              }
                              className="flex flex-col items-start justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#B47309] border border-white/10 hover:border-[#B47309] text-left transition-all cursor-pointer group"
                            >
                              <div className="w-full flex items-center justify-between gap-2">
                                <span className="font-sans text-sm font-extrabold text-white group-hover:text-black">
                                  {region.label}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-black transition-transform group-hover:translate-x-0.5" />
                              </div>
                              <span className="font-sans text-[11px] text-neutral-400 group-hover:text-black/80 mt-0.5">
                                {region.sublabel}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Tailored Platform Recommendation */
                  <div className="space-y-5">
                    <div className="p-5 rounded-2xl bg-[#B47309] text-black border-2 border-[#E5A910] space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black text-[#E5A910] rounded-full font-mono text-[10px] font-bold uppercase tracking-widest">
                          <Check className="w-3 h-3" />
                          Supported in {selection.label}
                        </span>
                        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-black/75">
                          {recommendedPlatform}
                        </span>
                      </div>

                      <h4 className="font-sans text-xl font-black uppercase tracking-tight">
                        Join via {recommendedPlatform}
                      </h4>

                      <p className="font-sans text-xs sm:text-sm font-semibold text-black/85 leading-relaxed">
                        {isAfrica
                          ? 'Because you are joining from Africa, we recommend our Selar checkout link for seamless, supported local payments and instant community access.'
                          : `Because you are joining from ${selection.label}, we recommend our Gumroad checkout link for seamless international payments and instant community access.`}
                      </p>

                      <a
                        href={recommendedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-black text-white hover:bg-neutral-900 rounded-xl font-sans text-sm font-black uppercase tracking-widest transition-colors cursor-pointer"
                      >
                        <span>Continue to {recommendedPlatform}</span>
                        <ArrowRight className="w-4 h-4 text-[#E5A910]" />
                      </a>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <button
                        type="button"
                        onClick={() => setSelection(null)}
                        className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Change country
                      </button>

                      <a
                        href={isAfrica ? GUMROAD_URL : SELAR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-[#E5A910] transition-colors"
                      >
                        Use {isAfrica ? 'Gumroad' : 'Selar'} instead →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
