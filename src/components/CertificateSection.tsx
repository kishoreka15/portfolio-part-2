import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BriefcaseBusiness, GraduationCap, Medal, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const groups = [
	{
		title: 'Programming',
		icon: GraduationCap,
		accent: 'emerald',
		items: [
			[
				'My Profile in SkillRack',
				'https://drive.google.com/file/d/15Pck4JkmLs26t3r4bdKrB-q49VZ9MFaH/view?usp=sharing',
			],
			[
				'Python Bronze Medals - 100 Problems',
				'https://drive.google.com/file/d/1uMnmIs_F56gMSeO5yxsJOAplPujt1L_-/view?usp=sharing',
			],
			[
				'Python Hands-On Level',
				'https://drive.google.com/file/d/18JQ2m6ZHyBuL_Xel4dlGZsuDi2tn9yH-/view?usp=sharing',
			],
			[
				'Python Kickstart Level',
				'https://drive.google.com/file/d/1nTVo61y7j5r1lzd7mMQHxYKe6F0saXpe/view?usp=sharing',
			],
			[
				'Python 3.x - 50 Easy Challenges',
				'https://drive.google.com/file/d/1uTPHV-9s-4SmH28U7gpuoxrrFjP_BiwD/view?usp=sharing',
			],
			[
				'Python Very Easy Level',
				'https://drive.google.com/file/d/1v5l62IjOhEk2xfvDjdZgDai8iw3M6K_6/view?usp=sharing',
			],
		],
	},
	{
		title: 'Internships',
		icon: BriefcaseBusiness,
		accent: 'blue',
		items: [
			[
				'Data Science Internship',
				'https://drive.google.com/file/d/196DbXCME2tdaulvVeYmvG4Ri1V6Ynav0/view?usp=sharing',
			],
		],
	},
	{
		title: 'Journals',
		icon: Award,
		accent: 'violet',
		items: [
			[
				'Pentagonal Pyramid',
				'https://drive.google.com/file/d/1R-JhojKCMY0NmbNzPy-xhFhFt3yzP3Xm/view?usp=sharing',
			],
		],
	},
	{
		title: 'Prizes',
		icon: Trophy,
		accent: 'amber',
		items: [
			[
				'Project Expo - First Prize, College Level',
				'https://drive.google.com/file/d/1bnNFab1M2Sk9GOO3vyRfDNdtQMqpZ82B/view?usp=sharing',
			],
			[
				'Poster Making - Second Prize, College Level',
				'https://drive.google.com/file/d/1CU9ekgetL_w031pHfPC9IGD6TuXaqbPk/view?usp=sharing',
			],
		],
	},
	{
		title: 'MS Office',
		icon: Medal,
		accent: 'yellow',
		items: [
			[
				'Microsoft Excel',
				'https://drive.google.com/file/d/15MbnGmcaEo1FC9CrwqLYsT0iVd1MhM3Q/view?usp=sharing',
			],
		],
	},
];

export const CertificateSection: React.FC = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const titleRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const ctx = gsap.context(() => {
			gsap.fromTo(
				titleRef.current,
				{ y: 30, opacity: 0, filter: 'blur(10px)' },
				{
					y: 0,
					opacity: 1,
					filter: 'blur(0px)',
					duration: 0.8,
					ease: 'power3.out',
					scrollTrigger: {
						trigger: sectionRef.current,
						start: 'top 75%',
						toggleActions: 'play none none reverse',
					},
				},
			);

			gsap.fromTo(
				'.certificate-card',
				{ y: 55, opacity: 0, rotateX: -12, scale: 0.94 },
				{
					y: 0,
					opacity: 1,
					rotateX: 0,
					scale: 1,
					duration: 0.75,
					stagger: 0.11,
					ease: 'back.out(1.25)',
					scrollTrigger: {
						trigger: '.certificate-grid',
						start: 'top 82%',
						toggleActions: 'play none none reverse',
					},
				},
			);
		}, sectionRef);

		return () => ctx.revert();
	}, []);

	return (
		<section
			id="certificates"
			ref={sectionRef}
			className="relative w-full overflow-hidden border-t border-white/5 px-5 py-28 md:px-12"
		>
			<div className="absolute inset-0 opacity-70" aria-hidden="true">
				<div className="certificate-orb certificate-orb-one" />
				<div className="certificate-orb certificate-orb-two" />
			</div>

			<div className="relative z-10 mx-auto max-w-6xl">
				<div
					ref={titleRef}
					className="mb-14 flex flex-col items-center text-center"
				>
					<span className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#a31515]">
						Achievements
					</span>
					<h2 className="text-5xl font-black tracking-tight text-white md:text-7xl">
						CERTIFICATES.
					</h2>
					<div className="mt-3 h-1.5 w-20 rounded-full bg-[#a31515]" />
				</div>

				<div className="certificate-grid grid gap-5 md:grid-cols-2 lg:grid-cols-3">
					{groups.map((group) => {
						const Icon = group.icon;
						return (
							<article
								key={group.title}
								className="certificate-card glass glass-panel-card rounded-3xl border border-white/10 p-6 md:p-7"
							>
								<div className="mb-5 flex items-center gap-3 text-red-400">
									<span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05]">
										<Icon className="h-5 w-5" />
									</span>
									<h3 className="text-xl font-black uppercase tracking-wide text-white">
										{group.title}
									</h3>
								</div>
								<div className="flex flex-col gap-3">
									{group.items.map(([title, href]) => (
										<a
											key={title}
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-red-400/40 hover:bg-red-500/[0.08] hover:text-white"
										>
											<span>{title}</span>
											<span
												className="ml-3 transition-transform group-hover:translate-x-1"
												aria-hidden="true"
											>
												↗
											</span>
										</a>
									))}
								</div>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
};
