import { Component, Zap, Scissors, Leaf } from "lucide-react";

export function Services() {
	const services = [
		{
			title: "Metode Klem / Smart Klamp",
			description:
				"Metode modern tanpa jahitan, minim pendarahan, dan anak bisa langsung pakai celana. Proses cepat dan hasil estetis.",
			icon: <Component className="h-8 w-8 text-white" />,
			color: "bg-blue-500",
			features: ["Tanpa Perban", "Bisa Mandi Langsung", "Minim Nyeri"],
		},
		{
			title: "Metode Laser / Cauter",
			description:
				"Menggunakan pemanas elektrik untuk memotong kulit, meminimalkan pendarahan dibanding bedah konvensional.",
			icon: <Zap className="h-8 w-8 text-white" />,
			color: "bg-orange-500",
			features: ["Penyembuhan Relatif Cepat", "Biaya Terjangkau", "Hasil Rapi"],
		},
		{
			title: "Metode Stapler",
			description:
				"Teknologi terbaru menggabungkan pemotongan dan penjahitan dalam satu alat. Hasil sangat rapi dan presisi.",
			icon: <Scissors className="h-8 w-8 text-white" />,
			color: "bg-purple-500",
			features: [
				"Sangat Cepat",
				"Hasil Kosmetik Terbaik",
				"Tanpa Jahitan Manual",
			],
		},
		{
			title: "Sunat Gemuk",
			description:
				"Layanan khusus untuk anak dengan kondisi gemuk (mikropenis tertimbun lemak) tanpa perlu terapi hormon.",
			icon: <Leaf className="h-8 w-8 text-white" />,
			color: "bg-green-500",
			features: ["Tanpa Diet Ketat", "Dokter Spesialis", "Nyaman"],
		},
	];

	return (
		<section id="services" className="py-20 bg-gray-50 dark:bg-slate-900/50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center max-w-3xl mx-auto mb-16">
					<h2 className="text-base text-primary font-semibold tracking-wide uppercase">
						Layanan Kami
					</h2>
					<p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
						Metode Sunat Modern Terbaik
					</p>
					<p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 mx-auto">
						Pilih metode yang paling sesuai untuk buah hati Anda. Konsultasikan
						dengan dokter kami untuk rekomendasi terbaik.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{services.map((service, index) => (
						<div
							key={index}
							className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 p-8 hover:shadow-xl transition-shadow duration-300 flex flex-col items-start group">
							<div
								className={`p-4 rounded-xl ${service.color} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
								{service.icon}
							</div>
							<h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
								{service.title}
							</h3>
							<p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow leading-relaxed text-sm">
								{service.description}
							</p>
							<ul className="space-y-2 w-full">
								{service.features.map((feature, idx) => (
									<li
										key={idx}
										className="flex items-center text-sm text-gray-500 dark:text-gray-400">
										<span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
										{feature}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
