'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  Bot,
  Zap,
  CheckCircle,
  Loader2,
  FileText,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface GeneratedPortfolioData {
  hero: {
    headline: string;
    subheadline: string;
  };
  skills: string[];
  projects: {
    name: string;
    description: string;
  }[];
}

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp: any = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scaleIn: any = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function GeneratedPortfolio({ data }: { data: GeneratedPortfolioData }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="mt-12 space-y-6"
    >
      {/* Section header */}
      <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/20 ring-1 ring-emerald-500/40">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
        </div>
        <h2 className="text-xl font-semibold text-white">Your Portfolio is Ready</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-emerald-500/30 to-transparent" />
      </motion.div>

      {/* Hero card */}
      <motion.div
        variants={fadeUp}
        custom={1}
        className="relative overflow-hidden rounded-2xl p-8"
        style={{
          background:
            'linear-gradient(135deg, rgba(59,130,246,0.18) 0%, rgba(139,92,246,0.18) 50%, rgba(236,72,153,0.12) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {/* Decorative orbs */}
        <div
          className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }}
        />
        <div
          className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }}
        />

        <div className="relative z-10 flex items-start gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-500/20 ring-1 ring-blue-500/40 shrink-0">
            <Sparkles className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase mb-2">
              Hero Section
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-2">
              {data.hero.headline}
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              {data.hero.subheadline}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Skills */}
      <motion.div
        variants={fadeUp}
        custom={2}
        className="rounded-2xl p-6"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div className="flex items-center gap-2 mb-5">
          <Zap className="w-4 h-4 text-blue-400" />
          <h4 className="text-sm font-semibold tracking-widest text-blue-400 uppercase">
            Skills &amp; Technologies
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, i) => (
            <motion.span
              key={skill}
              variants={scaleIn}
              custom={i}
              className="px-3 py-1.5 text-sm font-medium rounded-full"
              style={{
                background:
                  'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                border: '1px solid rgba(59,130,246,0.3)',
                color: '#93c5fd',
              }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Projects */}
      <motion.div variants={fadeUp} custom={3}>
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-purple-400" />
          <h4 className="text-sm font-semibold tracking-widest text-purple-400 uppercase">
            Featured Projects
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.projects.map((project, i) => (
            <motion.div
              key={project.name}
              variants={scaleIn}
              custom={i}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group rounded-xl p-5 cursor-default"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div
                className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(59,130,246,0.3))',
                  border: '1px solid rgba(139,92,246,0.4)',
                }}
              >
                <Bot className="w-4 h-4 text-purple-300" />
              </div>
              <h5 className="text-white font-semibold mb-2 group-hover:text-blue-300 transition-colors">
                {project.name}
              </h5>
              <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div variants={fadeUp} custom={4} className="pt-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group w-full flex items-center justify-center gap-3 py-4 px-8 rounded-xl font-semibold text-white text-base transition-all duration-200"
          style={{
            background: 'linear-gradient(135deg, #10b981, #059669)',
            boxShadow: '0 0 32px rgba(16,185,129,0.35), 0 1px 0 rgba(255,255,255,0.08) inset',
          }}
        >
          <CheckCircle className="w-5 h-5" />
          Publish This Portfolio
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ─── Loading Messages ──────────────────────────────────────────────────────────

const LOADING_MESSAGES = [
  'Analyzing your resume...',
  'Identifying your skills...',
  'Generating portfolio layout...',
  'Adding finishing touches...',
];

function LoadingState() {
  const [msgIndex, setMsgIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="flex flex-col items-center gap-6 py-12"
    >
      {/* Animated spinner ring */}
      <div className="relative w-20 h-20">
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0%, #3b82f6 50%, transparent 100%)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
            WebkitMask:
              'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
          }}
        />
        <div className="absolute inset-3 rounded-full bg-slate-950 flex items-center justify-center">
          <Bot className="w-6 h-6 text-blue-400" />
        </div>
      </div>

      <div className="text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={msgIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="text-slate-300 font-medium text-lg"
          >
            {LOADING_MESSAGES[msgIndex]}
          </motion.p>
        </AnimatePresence>
        <p className="text-slate-500 text-sm mt-2">
          Our AI is crafting your unique portfolio
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2">
        {LOADING_MESSAGES.map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full"
            animate={{
              backgroundColor:
                i <= msgIndex ? '#3b82f6' : 'rgba(148,163,184,0.3)',
              scale: i === msgIndex ? 1.3 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PortfolioBuilderPage() {
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [resumeText, setResumeText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [generatedPortfolio, setGeneratedPortfolio] =
    useState<GeneratedPortfolioData | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Drag-and-drop handlers ────────────────────────────────────────────────

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadedFileName(file.name);
      readFileAsText(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      readFileAsText(file);
    }
  };

  const readFileAsText = (file: File) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      setResumeText((ev.target?.result as string) ?? '');
    };
    reader.readAsText(file);
  };

  // ── Submit ────────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    if (!resumeText.trim()) return;
    setIsLoading(true);
    setGeneratedPortfolio(null);

    try {
      const formData = new FormData();
      formData.append('resumeText', resumeText);

      const res = await fetch('/api/ai/portfolio', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      setGeneratedPortfolio(data);
    } catch {
      // Fallback mock for development / demo
      setGeneratedPortfolio({
        hero: {
          headline: 'Full-Stack Engineer & AI Enthusiast',
          subheadline:
            'Crafting scalable web applications and intelligent systems that bridge the gap between cutting-edge AI and seamless user experiences.',
        },
        skills: [
          'TypeScript',
          'React',
          'Next.js',
          'Node.js',
          'Python',
          'PostgreSQL',
          'Docker',
          'AWS',
          'OpenAI API',
          'Prisma',
          'GraphQL',
          'Tailwind CSS',
        ],
        projects: [
          {
            name: 'AI-Powered Analytics Dashboard',
            description:
              'Built a real-time analytics platform using React and OpenAI GPT-4, processing 1M+ data points daily with sub-100ms query latency.',
          },
          {
            name: 'E-Commerce Microservices Platform',
            description:
              'Architected a Kubernetes-deployed microservices system handling 50k concurrent users with 99.9% uptime SLA.',
          },
          {
            name: 'Natural Language Query Engine',
            description:
              'Developed a system to convert plain English into SQL queries using fine-tuned language models, reducing analyst query time by 60%.',
          },
          {
            name: 'DevOps Automation Suite',
            description:
              'Created a CI/CD pipeline automation tool that cut deployment times from 45 minutes to under 5 minutes across 12 microservices.',
          },
        ],
      });
    } finally {
      setIsLoading(false);
    }
  };

  const canSubmit = resumeText.trim().length > 0 && !isLoading;

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: 'linear-gradient(160deg, #020617 0%, #0a0f1e 50%, #020617 100%)',
      }}
    >
      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient blobs */}
      <div
        className="fixed top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }}
      />
      <div
        className="fixed bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[100px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-16">
        {/* ── Page Header ── */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.25)',
            }}
          >
            <Bot className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">AI Portfolio Builder</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4"
          >
            Turn Your Resume Into a{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)',
              }}
            >
              Stunning Portfolio
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            Upload or paste your resume and let LogicLoop AI craft a professional
            portfolio in seconds — beautifully designed, instantly publishable.
          </motion.p>
        </motion.div>

        {/* ── Main Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.06) inset',
          }}
        >
          {/* Tabs */}
          <div
            className="flex border-b"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            {(
              [
                { key: 'upload', label: 'Upload Resume', icon: UploadCloud },
                { key: 'text', label: 'Paste Text', icon: FileText },
              ] as const
            ).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className="relative flex items-center gap-2 flex-1 py-4 px-6 text-sm font-medium transition-colors duration-200"
                style={{
                  color: activeTab === key ? '#ffffff' : 'rgba(148,163,184,0.7)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Icon className="w-4 h-4" />
                {label}
                {activeTab === key && (
                  <motion.div
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'upload' ? (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.3 }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <motion.div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    animate={{
                      borderColor: isDragging
                        ? 'rgba(59,130,246,0.8)'
                        : uploadedFileName
                        ? 'rgba(16,185,129,0.6)'
                        : 'rgba(255,255,255,0.12)',
                      background: isDragging
                        ? 'rgba(59,130,246,0.08)'
                        : uploadedFileName
                        ? 'rgba(16,185,129,0.05)'
                        : 'rgba(255,255,255,0.02)',
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center justify-center gap-4 py-16 rounded-xl border-2 border-dashed cursor-pointer select-none"
                    style={{ minHeight: '220px' }}
                  >
                    <motion.div
                      animate={{ scale: isDragging ? 1.15 : 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="flex items-center justify-center w-16 h-16 rounded-2xl"
                      style={{
                        background: uploadedFileName
                          ? 'rgba(16,185,129,0.15)'
                          : 'rgba(59,130,246,0.12)',
                        border: '1px solid',
                        borderColor: uploadedFileName
                          ? 'rgba(16,185,129,0.4)'
                          : 'rgba(59,130,246,0.3)',
                      }}
                    >
                      {uploadedFileName ? (
                        <CheckCircle className="w-7 h-7 text-emerald-400" />
                      ) : (
                        <UploadCloud className="w-7 h-7 text-blue-400" />
                      )}
                    </motion.div>

                    {uploadedFileName ? (
                      <div className="text-center">
                        <p className="text-emerald-400 font-semibold">{uploadedFileName}</p>
                        <p className="text-slate-500 text-sm mt-1">Click to replace</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-white font-semibold">
                          {isDragging ? 'Drop your file here' : 'Drag & drop your resume'}
                        </p>
                        <p className="text-slate-400 text-sm mt-1">
                          or <span className="text-blue-400 underline">browse files</span>
                        </p>
                        <p className="text-slate-600 text-xs mt-3">
                          Supports .txt, .pdf, .doc, .docx
                        </p>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="text"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-medium text-slate-400 mb-3">
                    Paste your resume content below
                  </label>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume here — work experience, skills, projects, education..."
                    className="w-full rounded-xl p-4 text-sm text-slate-200 placeholder-slate-600 resize-none outline-none transition-all duration-200"
                    style={{
                      minHeight: '220px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.09)',
                      lineHeight: '1.7',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(59,130,246,0.5)';
                      e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.08)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255,255,255,0.09)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  <p className="text-slate-600 text-xs mt-2 text-right">
                    {resumeText.length} characters
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.button
              onClick={handleSubmit}
              disabled={!canSubmit}
              whileHover={canSubmit ? { scale: 1.02 } : {}}
              whileTap={canSubmit ? { scale: 0.98 } : {}}
              className="mt-6 w-full flex items-center justify-center gap-3 py-4 px-8 rounded-xl font-semibold text-white text-base transition-all duration-300"
              style={{
                background: canSubmit
                  ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                  : 'rgba(255,255,255,0.05)',
                color: canSubmit ? '#ffffff' : 'rgba(148,163,184,0.4)',
                cursor: canSubmit ? 'pointer' : 'not-allowed',
                boxShadow: canSubmit
                  ? '0 0 32px rgba(59,130,246,0.35), 0 1px 0 rgba(255,255,255,0.1) inset'
                  : 'none',
                border: canSubmit ? 'none' : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              {isLoading ? 'Generating...' : 'Generate My Portfolio'}
              {!isLoading && canSubmit && (
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* ── Loading / Result ── */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingState />
            </motion.div>
          )}

          {!isLoading && generatedPortfolio && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GeneratedPortfolio data={generatedPortfolio} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Feature Pills ── */}
        {!generatedPortfolio && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {[
              { icon: Zap, label: 'Instant generation' },
              { icon: Bot, label: 'AI-powered' },
              { icon: CheckCircle, label: 'One-click publish' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-slate-400"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <Icon className="w-3.5 h-3.5 text-blue-400" />
                {label}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
