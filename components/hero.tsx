import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Hero() {
	return (
		<section
			id="home"
			className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
			{/* Background Elements */}
			<div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 -z-10" />
			<div className="absolute top-0 right-0 w-1/3 h-full bg-blue-100/50 dark:bg-blue-900/20 blur-3xl -z-10 rounded-bl-full" />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					<div className="space-y-8 text-center lg:text-left animate-in slide-in-from-bottom-10 fade-in duration-700">
						<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary font-medium text-sm">
							<span className="relative flex h-2 w-2">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
								<span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
							</span>
							Metode Modern & Tanpa Rasa Sakit
						</div>

						<h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
							Sunat Nyaman, <br />
							<span className="text-primary text-glow">Cepat Sembuh</span>
						</h1>

						<p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
							Rumah Sunat Al Zenit menghadirkan pengalaman sunat yang
							menyenangkan dengan teknologi terkini. Ditangani oleh mantri Zainudin
							berpengalaman, aman, higienis, dan ramah anak.
						</p>

						<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
							<Link
								href="#booking"
								className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 bg-primary rounded-xl hover:bg-primary/90 hover:shadow-lg hover:shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
								Booking Sekarang
								<ArrowRight className="ml-2 h-5 w-5" />
							</Link>
							<Link
								href="#services"
								className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-700 transition-all duration-200 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200">
								Lihat Layanan
							</Link>
						</div>

						<div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-gray-500 dark:text-gray-400">
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-5 w-5 text-green-500" />
								<span>Mantri Profesional</span>
							</div>
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-5 w-5 text-green-500" />
								<span>Alat Steril</span>
							</div>
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-5 w-5 text-green-500" />
								<span>Bius Tanpa Jarum</span>
							</div>
						</div>
					</div>

					<div className="relative animate-in slide-in-from-right-10 fade-in duration-1000 delay-200">
						<div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 glass-card aspect-auto">
							{/* Placeholder until we have a real image, using a nice gradient block for now */}
							<div className="w-full h-[400px] bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center text-gray-400">
								<div className="text-center p-8">
									<p className="text-6xl mb-4">🩺</p>
									<p className="font-medium">Foto Klinik / Anak Ceria</p>
								</div>
							</div>
						</div>

						{/* Floating Badge */}
						<div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-slate-700 max-w-xs animate-bounce duration-[3000ms]">
							<div className="flex items-center gap-4">
								<div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round">
										<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
									</svg>
								</div>
								<div>
									<p className="font-bold text-gray-900 dark:text-white">
										Rating 4.9/5
									</p>
									<p className="text-xs text-gray-500">Dari 2000+ Pasien Puas</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
