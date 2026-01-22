import { ShieldCheck, Heart, Clock, Award } from "lucide-react";

export function About() {
	const features = [
		{
			icon: <ShieldCheck className="h-6 w-6 text-primary" />,
			title: "Steril & Higienis",
			desc: "Kami menggunakan peralatan sekali pakai dan prosedur sterilisasi standar medis tinggi.",
		},
		{
			icon: <Heart className="h-6 w-6 text-primary" />,
			title: "Ramah Anak",
			desc: "Pendekatan hipnoterapi dan suasana klinik yang menyenangkan membuat anak tidak takut.",
		},
		{
			icon: <Clock className="h-6 w-6 text-primary" />,
			title: "Proses Cepat",
			desc: "Metode modern memungkinkan durasi tindakan hanya 10-15 menit.",
		},
		{
			icon: <Award className="h-6 w-6 text-primary" />,
			title: "Dokter Berpengalaman",
			desc: "Ditangani langsung oleh dokter yang telah menangani ribuan kasus sunat.",
		},
	];

	return (
		<section id="about" className="py-20 overflow-hidden relative">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				<div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
					<div className="mb-12 lg:mb-0">
						{/* Decorative blob */}
						<div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>

						<h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-3">
							Tentang Kami
						</h2>
						<h3 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl mb-6">
							Mengapa Memilih <br />
							<span className="text-primary">Rumah Sunat Al Zenit?</span>
						</h3>
						<p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
							Kami berdedikasi untuk memberikan layanan sunat terbaik yang
							mengutamakan kenyamanan dan keselamatan pasien. Dengan perpaduan
							teknologi medis terkini dan pendekatan yang ramah, kami mengubah
							persepsi sunat menjadi pengalaman yang positif.
						</p>

						<div className="grid sm:grid-cols-2 gap-6">
							{features.map((feature, idx) => (
								<div key={idx} className="flex gap-4">
									<div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 dark:bg-slate-800 flex items-center justify-center">
										{feature.icon}
									</div>
									<div>
										<h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
											{feature.title}
										</h4>
										<p className="text-sm text-gray-600 dark:text-gray-400">
											{feature.desc}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>

					<div className="relative">
						<div className="relative rounded-2xl overflow-hidden shadow-2xl glass-card aspect-video lg:aspect-square">
							{/* Placeholder Image */}
							<div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex flex-col items-center justify-center text-gray-400">
								<p className="text-6xl mb-4">🏥</p>
								<p className="font-medium">Foto Interior Klinik</p>
								<p className="text-sm">Ruang Tindakan / Ruang Tunggu</p>
							</div>
						</div>
						{/* Decorative element */}
						<div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-2xl -z-10"></div>
					</div>
				</div>
			</div>
		</section>
	);
}
