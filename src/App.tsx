import { useState, useEffect, useRef } from 'react';

// Animated Counter Hook
function useCountUp(end: number, duration: number = 2000, start: number = 0) {
  const [count, setCount] = useState(start);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * (end - start) + start));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, start, duration]);

  return { count, ref };
}

// Navigation Component
function Navigation({ onGetStarted }: { onGetStarted: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#technology', label: 'Technology' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#impact', label: 'Impact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-surface-container-lowest/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2">
            <ShieldIcon className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-navy">BlockID</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-on-surface-variant hover:text-navy font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button 
              onClick={onGetStarted}
              className="bg-primary text-white hover:bg-primary-container px-5 py-2.5 rounded-2xl font-semibold transition-all hover:scale-105 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-teal-500/25"
            >
              Get Started
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-container-lowest/95 backdrop-blur-lg border-t">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="block text-on-surface-variant hover:text-navy font-medium py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button 
              onClick={() => {
                setMobileOpen(false);
                onGetStarted();
              }}
              className="w-full bg-primary text-white hover:bg-primary-container px-5 py-2.5 rounded-2xl font-semibold mt-4"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// Hero Section
function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary text-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <GridPattern />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <FloatingIcon icon={<CredentialIcon />} style="top: 20% left: 10%" delay="0s" />
        <FloatingIcon icon={<BlockchainIcon />} style="top: 60% left: 5%" delay="0.5s" />
        <FloatingIcon icon={<ShieldIcon className="w-12 h-12" />} style="top: 30% right: 10%" delay="1s" />
        <FloatingIcon icon={<LockIcon />} style="top: 70% right: 15%" delay="1.5s" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Solana Badge */}
        <div className="inline-flex items-center gap-2 bg-surface-container-highest glass-panel border border-transparent rounded-full px-4 py-2 mb-8 animate-fade-in">
          <SolanaLogo />
          <span className="text-on-surface/90 text-sm font-medium">Built on Solana</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-on-surface mb-6 leading-tight">
          Decentralized e-KYC
          <br />
          <span className="bg-gradient-to-r from-teal-400 to-gold bg-clip-text text-transparent">
            for Nepal's Future
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-on-surface-variant max-w-3xl mx-auto mb-10 leading-relaxed">
          Zero-knowledge, blockchain-anchored identity verification that brings 
          citizen-owned KYC to Nepal — inspired by Bhutan's NDI, powered by Solana.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onGetStarted}
            className="group bg-primary text-white hover:bg-primary-container px-8 py-4 rounded-3xl font-semibold text-lg transition-all hover:scale-105 hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] hover:shadow-teal-500/30 flex items-center gap-2"
          >
            Start Verification
            <ArrowIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <a href="#technology" className="group bg-surface-container-highest hover:bg-surface-container-lowest/20 glass-panel border border-transparent text-on-surface px-8 py-4 rounded-3xl font-semibold text-lg transition-all hover:scale-105 flex items-center gap-2">
            Explore Technology
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-on-surface-variant text-sm">
          <div className="flex items-center gap-2">
            <CheckBadgeIcon className="w-5 h-5 text-primary" />
            <span>W3C DIDs Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckBadgeIcon className="w-5 h-5 text-primary" />
            <span>zk-SNARK Secured</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckBadgeIcon className="w-5 h-5 text-primary" />
            <span>Privacy-First Design</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDownIcon className="w-6 h-6 text-on-surface/50" />
      </div>
    </section>
  );
}

// Problem Section
function ProblemSection() {
  const problems = [
    {
      icon: <DatabaseIcon />,
      title: "Siloed Data, Single Points of Failure",
      description: "Citizens' identity data sits in centralized repositories across banks, telcos, and government portals. One breach exposes everything — and has."
    },
    {
      icon: <RepeatIcon />,
      title: "Repetitive Verification, Zero Portability",
      description: "Every institution requires fresh KYC verification. The same Nepali citizen resubmits the same documents dozens of times, with zero recognition between services."
    },
    {
      icon: <GlobeIcon />,
      title: "Migrant Workers Left Behind",
      description: "3-4 million Nepali workers abroad carry national identity that foreign institutions cannot verify. Financial inclusion remains a distant dream."
    },
  ];

  return (
    <section id="features" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">The Problem</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface mt-4 mb-6">
            Nepal's Identity Infrastructure
            <br />is Broken
          </h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Three structural failures that affect every Nepali citizen, every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group bg-surface-container glass-panel border border-transparent rounded-[2rem] p-8 hover:bg-surface-container-highest hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-teal-500/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <div className="text-primary">{problem.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-4">{problem.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Solution Section
function SolutionSection() {
  const principles = [
    {
      icon: <LockIcon />,
      title: "Zero Raw Data On-Chain",
      description: "Your personal information never leaves your device. zk-SNARK proofs verify attributes without revealing data."
    },
    {
      icon: <RepeatIcon />,
      title: "Verify Once, Use Everywhere",
      description: "A single verification mints a portable credential. Present it to any institution without repeating the process."
    },
    {
      icon: <UserIcon />,
      title: "Full Citizen Control",
      description: "Grant scoped, time-limited permissions. Revoke access instantly. An immutable audit log tracks every verification."
    },
  ];

  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">The Solution</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-4 mb-6">
              Identity You
              <br />
              <span className="text-primary">Control</span>
            </h2>
            <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">
              BlockID decentralizes KYC by anchoring Nepal's identity verification layer onto 
              the Solana blockchain using zero-knowledge cryptography and W3C Decentralized 
              Identifier standards.
            </p>
            <div className="space-y-6">
              {principles.map((principle, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-surface-container-highest rounded-2xl flex items-center justify-center">
                    <div className="text-primary">{principle.icon}</div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy mb-1">{principle.title}</h4>
                    <p className="text-on-surface-variant text-sm">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Credential Card Visualization */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-gold/20 rounded-3xl blur-3xl" />
            <div className="relative bg-surface-container-lowest rounded-3xl shadow-[0_30px_60px_rgb(0,0,0,0.08)] p-8 border border-transparent">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-surface-container rounded-2xl flex items-center justify-center">
                  <ShieldIcon className="w-6 h-6 text-on-surface" />
                </div>
                <div>
                  <p className="font-semibold text-navy">BlockID Credential</p>
                  <p className="text-xs text-on-surface-variant">Verified Identity</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <CredentialField label="Nationality" value="Nepalese Citizen" verified />
                <CredentialField label="Age Verification" value="18+" verified />
                <CredentialField label="issued" value="2024-01-15" />
                <CredentialField label="Expires" value="2034-01-15" />
              </div>

              <div className="mt-6 pt-6 border-t border-transparent">
                <div className="flex items-center justify-between text-xs text-on-surface-variant">
                  <span className="font-mono">DID:7f7...3a2b</span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-primary text-white rounded-full animate-pulse" />
                    On-chain verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CredentialField({ label, value, verified }: { label: string; value: string; verified?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3 px-4 bg-surface-container-low rounded-2xl">
      <div>
        <p className="text-xs text-on-surface-variant uppercase tracking-wider">{label}</p>
        <p className="font-semibold text-navy">{value}</p>
      </div>
      {verified && (
        <div className="w-6 h-6 bg-surface-container-highest rounded-full flex items-center justify-center">
          <CheckIcon className="w-4 h-4 text-primary" />
        </div>
      )}
    </div>
  );
}

// Technology Section
function TechnologySection() {
  const technologies = [
    {
      icon: <SolanaLogo />,
      title: "Solana + Anchor",
      description: "65,000 TPS throughput, sub-second finality, negligible fees. The only chain viable for national-scale identity.",
      detail: "Bubblegum cNFTs for cost-efficient credential issuance"
    },
    {
      icon: <LockIcon />,
      title: "zk-SNARKs",
      description: "Groth16 proofs verify identity attributes without revealing underlying personal data.",
      detail: "Zero-knowledge cryptography for privacy-first verification"
    },
    {
      icon: <CredentialIcon />,
      title: "W3C DIDs + VCs",
      description: "Internationally interoperable, standards-compliant identity layer.",
      detail: "Decentralized Identifiers + Verifiable Credentials"
    },
    {
      icon: <ShieldIcon />,
      title: "AES-256 + HSM",
      description: "Device-side encryption and hardware security module for secure key custody.",
      detail: "Bank-grade security for sensitive credentials"
    },
    {
      icon: <DatabaseIcon />,
      title: "IPFS / Arweave",
      description: "Decentralized, censorship-resistant off-chain storage for encrypted document hashes.",
      detail: "Permanent, tamper-proof document verification"
    },
    {
      icon: <MobileIcon />,
      title: "Mobile-First",
      description: "Built for low-bandwidth environments. Works offline. Privacy stays on device.",
      detail: "Designed for Nepal's connectivity reality"
    },
  ];

  return (
    <section id="technology" className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Technology Stack</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-4 mb-6">
            Built for Scale.
            <br />Designed for Privacy.
          </h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            A carefully selected stack that combines the best in blockchain performance 
            with battle-tested privacy cryptography.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group relative bg-surface-container-low hover:bg-surface-container rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-12 h-12 bg-surface-container-lowest rounded-3xl flex items-center justify-center mb-4 group-hover:bg-primary text-white/10 transition-colors">
                <div className="text-navy group-hover:text-primary transition-colors">{tech.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-on-surface transition-colors">{tech.title}</h3>
              <p className="text-on-surface-variant group-hover:text-on-surface-variant transition-colors mb-4">{tech.description}</p>
              <p className="text-xs text-primary font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                {tech.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Government Verification",
      description: "A citizen's identity is verified once by a government-authorized authority using biometrics and national documents.",
      icon: <UserIcon />,
    },
    {
      number: "02",
      title: "zk-Proof Generation",
      description: "A zk-SNARK proof is generated on-device — no raw data ever leaves the phone. Cryptographic guarantee of accuracy.",
      icon: <LockIcon />,
    },
    {
      number: "03",
      title: "cNFT Minting",
      description: "The proof is minted as a compressed NFT on Solana, serving as a portable, tamper-proof credential.",
      icon: <SolanaLogo />,
    },
    {
      number: "04",
      title: "Scoped Access",
      description: "When any institution needs verification, the citizen grants a scoped, time-limited permission.",
      icon: <ShieldIcon />,
    },
    {
      number: "05",
      title: "Verification & Audit",
      description: "The verifier receives only what they need, backed by an immutable on-chain audit log. Citizen retains full control.",
      icon: <CheckBadgeIcon />,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-4 mb-6">
            Five Steps to
            <br />
            <span className="text-primary">Sovereign Identity</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-gold to-teal-500" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`lg:flex lg:items-center lg:justify-between ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-transparent hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl font-bold text-primary/20">{step.number}</span>
                      <div className="w-12 h-12 bg-surface-container-highest rounded-3xl flex items-center justify-center">
                        <div className="text-primary">{step.icon}</div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                    <p className="text-on-surface-variant leading-relaxed">{step.description}</p>
                  </div>
                </div>
                
                {/* Center dot */}
                <div className="hidden lg:flex lg:w-2/12 lg:justify-center">
                  <div className="w-4 h-4 bg-primary text-white rounded-full border-4 border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]" />
                </div>
                
                <div className="lg:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Impact Section
function ImpactSection() {
  const { count: tps } = useCountUp(65000);
  const { count: million } = useCountUp(4, 2000, 0);

  const metrics = [
    {
      value: tps.toLocaleString(),
      suffix: "",
      label: "Transactions Per Second",
      description: "Solana's throughput handles national-scale verification demand"
    },
    {
      value: million.toString(),
      suffix: "M+",
      label: "Migrant Workers",
      description: "Nepali workers abroad who need portable, recognized identity"
    },
    {
      value: "0",
      suffix: "",
      label: "Personal Data On-Chain",
      description: "Only cryptographic proofs leave your device — never raw data"
    },
  ];

  return (
    <section id="impact" className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Impact</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface mt-4 mb-6">
            Built for
            <span className="text-gold"> Nepal's Scale</span>
          </h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            30 million citizens. Millions of overseas workers. One unified identity layer.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="text-center p-8 bg-surface-container glass-panel border border-transparent rounded-[2rem]"
            >
              <div className="text-5xl md:text-6xl font-bold text-on-surface mb-2">
                {metric.value}
                <span className="text-primary">{metric.suffix}</span>
              </div>
              <p className="text-lg font-semibold text-gold mb-2">{metric.label}</p>
              <p className="text-on-surface-variant text-sm">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Future Roadmap Section
function FutureSection() {
  const roadmap = [
    {
      title: "Cross-Border Portability",
      description: "Enable credential recognition within SAARC nations, starting with Bhutan's NDI framework.",
      status: "Planning"
    },
    {
      title: "NRB Fintech Integration",
      description: "Partner with Nepal Rastra Bank's regulatory sandbox for compliant fintech onboarding.",
      status: "In Progress"
    },
    {
      title: "Public SDK Release",
      description: "Open-source toolkit enabling other South Asian governments to adopt the BlockID model.",
      status: "Development"
    },
    {
      title: "Low-Bandwidth Mobile App",
      description: "Native mobile experience optimized for Nepal's connectivity realities, works offline.",
      status: "Planning"
    },
  ];

  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Future Scope</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-4 mb-6">
            Expanding the
            <br />
            <span className="text-primary">Vision</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {roadmap.map((item, index) => (
            <div
              key={index}
              className="group relative bg-surface-container-low hover:bg-gradient-to-br hover:from-teal-500/5 hover:to-gold/5 rounded-[2rem] p-8 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-surface-container-highest text-teal-700">
                  {item.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 bg-surface-container-low relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary text-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface mb-6">
          Ready to Build
          <br />
          <span className="text-primary">Nepal's Digital Future?</span>
        </h2>
        <p className="text-on-surface-variant text-lg mb-10 max-w-2xl mx-auto">
          BlockID is looking for partnerships with government agencies, financial institutions, 
          and technology organizations committed to digital identity sovereignty.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-primary text-white hover:bg-primary-container text-on-surface px-8 py-4 rounded-3xl font-semibold text-lg transition-all hover:scale-105 hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] hover:shadow-teal-500/30">
            Partner With Us
          </button>
          <button className="bg-surface-container-highest hover:bg-surface-container-lowest/20 glass-panel border border-transparent text-on-surface px-8 py-4 rounded-3xl font-semibold text-lg transition-all hover:scale-105">
            Read the Whitepaper
          </button>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <ShieldIcon className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-on-surface">BlockID</span>
            </div>
            <p className="text-on-surface-variant max-w-md mb-6">
              Decentralized, zero-knowledge identity verification for Nepal. 
              Built with privacy at its core, powered by Solana.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-on-surface-variant">Powered by</span>
              <SolanaLogo className="w-6 h-6 opacity-50" />
            </div>
          </div>
          
          <div>
            <h4 className="text-on-surface font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-on-surface-variant">
              <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#technology" className="hover:text-primary transition-colors">Technology</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#impact" className="hover:text-primary transition-colors">Impact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-on-surface font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">Twitter / X</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-transparent flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-on-surface-variant text-sm">
            © 2024 BlockID. Inspired by Bhutan's NDI framework.
          </p>
          <p className="text-on-surface-variant text-xs">
            For educational purposes. Not affiliated with the Government of Nepal.
          </p>
        </div>
      </div>
    </footer>
  );
}

// SVG Icons
function ShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}

function SolanaLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none">
      <defs>
        <linearGradient id="solana-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9945FF"/>
          <stop offset="50%" stopColor="#14F195"/>
          <stop offset="100%" stopColor="#00D4AA"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="50" stroke="url(#solana-gradient)" strokeWidth="4" fill="none"/>
      <path d="M85 55c-8-8-16-12-25-12-15 0-25 10-25 25s10 25 25 25c9 0 17-4 25-12" stroke="url(#solana-gradient)" strokeWidth="4" fill="none"/>
      <circle cx="60" cy="60" r="8" fill="url(#solana-gradient)"/>
    </svg>
  );
}

function CheckIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20,6 9,17 4,12"/>
    </svg>
  );
}

function ArrowIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12,5 19,12 12,19"/>
    </svg>
  );
}

function ChevronDownIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6,9 12,15 18,9"/>
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg className="w-6 h-6 text-on-surface" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="w-6 h-6 text-on-surface" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  );
}

function RepeatIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17,1 21,5 17,9"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
      <polyline points="7,23 3,19 7,15"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );
}

function UserIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}

function CheckBadgeIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22,4 12,14.01 9,11.01"/>
    </svg>
  );
}

function CredentialIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <circle cx="9" cy="10" r="2"/>
      <path d="M15 8h2"/>
      <path d="M15 12h2"/>
      <line x1="7" y1="16" x2="13" y2="16"/>
    </svg>
  );
}

function BlockchainIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/>
      <rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
      <line x1="10" y1="6.5" x2="14" y2="6.5"/>
      <line x1="6.5" y1="10" x2="6.5" y2="14"/>
      <line x1="17.5" y1="10" x2="17.5" y2="14"/>
      <line x1="10" y1="17.5" x2="14" y2="17.5"/>
    </svg>
  );
}

function MobileIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  );
}

// Floating Icon Component
function FloatingIcon({ icon, style, delay }: { icon: React.ReactNode; style: string; delay: string }) {
  return (
    <div 
      className="absolute animate-float opacity-20 text-primary pointer-events-none"
      style={{ ...parseStyle(style), animationDelay: delay } as React.CSSProperties}
    >
      {icon}
    </div>
  );
}

function parseStyle(style: string): React.CSSProperties {
  const result: Record<string, string> = {};
  style.split(';').forEach(s => {
    const [key, value] = s.split(':').map(s => s.trim());
    if (key && value) {
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      result[cssKey] = value;
    }
  });
  return result as React.CSSProperties;
}

// Grid Pattern Background
function GridPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

// Main App Component
import KycFlow from './KycFlow';

export default function App() {
  const [showKycFlow, setShowKycFlow] = useState(false);

  return (
    <div className="font-sans antialiased">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
      
      {showKycFlow ? (
        <KycFlow onBack={() => setShowKycFlow(false)} />
      ) : (
        <>
          <Navigation onGetStarted={() => setShowKycFlow(true)} />
          <HeroSection onGetStarted={() => setShowKycFlow(true)} />
          <ProblemSection />
          <SolutionSection />
          <TechnologySection />
          <HowItWorksSection />
          <ImpactSection />
          <FutureSection />
          <CTASection />
          <Footer />
        </>
      )}
    </div>
  );
}
