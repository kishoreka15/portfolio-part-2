import React from 'react';
import { ArrowLeft, Award, BriefcaseBusiness, GraduationCap, Medal, Trophy } from 'lucide-react';

interface CertificateLink {
  title: string;
  href: string;
}

interface CertificateGroup {
  title: string;
  icon: React.ReactNode;
  color: string;
  items: CertificateLink[];
}

const groups: CertificateGroup[] = [
  {
    title: 'Programming',
    icon: <GraduationCap className="h-5 w-5" />,
    color: 'border-emerald-400/25 hover:border-emerald-400/60',
    items: [
      { title: 'My Profile in SkillRack', href: 'https://drive.google.com/file/d/15Pck4JkmLs26t3r4bdKrB-q49VZ9MFaH/view?usp=sharing' },
      { title: 'Python Bronze Medals - 100 Problems', href: 'https://drive.google.com/file/d/1uMnmIs_F56gMSeO5yxsJOAplPujt1L_-/view?usp=sharing' },
      { title: 'Python Hands-On Level', href: 'https://drive.google.com/file/d/18JQ2m6ZHyBuL_Xel4dlGZsuDi2tn9yH-/view?usp=sharing' },
      { title: 'Python Kickstart Level', href: 'https://drive.google.com/file/d/1nTVo61y7j5r1lzd7mMQHxYKe6F0saXpe/view?usp=sharing' },
      { title: 'Python 3.x - 50 Easy Challenges', href: 'https://drive.google.com/file/d/1uTPHV-9s-4SmH28U7gpuoxrrFjP_BiwD/view?usp=sharing' },
      { title: 'Python Very Easy Level', href: 'https://drive.google.com/file/d/1v5l62IjOhEk2xfvDjdZgDai8iw3M6K_6/view?usp=sharing' },
    ],
  },
  {
    title: 'Internships',
    icon: <BriefcaseBusiness className="h-5 w-5" />,
    color: 'border-blue-400/25 hover:border-blue-400/60',
    items: [
      { title: 'Data Science Internship', href: 'https://drive.google.com/file/d/196DbXCME2tdaulvVeYmvG4Ri1V6Ynav0/view?usp=sharing' },
    ],
  },
  {
    title: 'Journals',
    icon: <Award className="h-5 w-5" />,
    color: 'border-violet-400/25 hover:border-violet-400/60',
    items: [
      { title: 'Pentagonal Pyramid', href: 'https://drive.google.com/file/d/1R-JhojKCMY0NmbNzPy-xhFhFt3yzP3Xm/view?usp=sharing' },
    ],
  },
  {
    title: 'Prizes',
    icon: <Trophy className="h-5 w-5" />,
    color: 'border-amber-400/25 hover:border-amber-400/60',
    items: [
      { title: 'Project Expo - First Prize, College Level', href: 'https://drive.google.com/file/d/1bnNFab1M2Sk9GOO3vyRfDNdtQMqpZ82B/view?usp=sharing' },
      { title: 'Poster Making - Second Prize, College Level', href: 'https://drive.google.com/file/d/1CU9ekgetL_w031pHfPC9IGD6TuXaqbPk/view?usp=sharing' },
    ],
  },
  {
    title: 'MS Office',
    icon: <Medal className="h-5 w-5" />,
    color: 'border-yellow-400/25 hover:border-yellow-400/60',
    items: [
      { title: 'Microsoft Excel', href: 'https://drive.google.com/file/d/15MbnGmcaEo1FC9CrwqLYsT0iVd1MhM3Q/view?usp=sharing' },
    ],
  },
];

export const Certificates: React.FC = () => (
  <main className="relative min-h-screen w-full overflow-hidden bg-[#07070a] px-5 py-16 text-gray-100 md:px-12">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(163,21,21,0.22),transparent_42%),linear-gradient(135deg,#09090d,#0d0d14)]" />
    <div className="relative z-10 mx-auto max-w-5xl">
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          window.history.pushState({}, '', window.location.pathname);
          window.dispatchEvent(new PopStateEvent('popstate'));
          setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 50);
        }}
        className="glass mb-10 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Projects
      </a>

      <header className="mb-12 flex flex-col items-center text-center">
        <span className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#a31515]">Achievements</span>
        <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">CERTIFICATIONS.</h1>
        <div className="mt-3 h-1.5 w-20 rounded-full bg-[#a31515]" />
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.title} className="glass rounded-3xl border border-white/10 p-6 md:p-8">
            <div className="mb-5 flex items-center gap-3 text-red-400">
              {group.icon}
              <h2 className="text-xl font-black uppercase tracking-wide text-white">{group.title}</h2>
            </div>
            <div className="flex flex-col gap-3">
              {group.items.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-2xl border bg-white/[0.04] px-4 py-3 text-sm font-semibold text-gray-200 transition-all hover:-translate-y-0.5 hover:bg-white/[0.08] hover:text-white ${group.color}`}
                >
                  {item.title} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  </main>
);
