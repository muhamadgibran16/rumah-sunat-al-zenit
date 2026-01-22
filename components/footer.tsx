import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
	return (
		<footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
					<div className="col-span-1 md:col-span-1">
						<h2 className="text-2xl font-bold text-white mb-4">
							Rumah Sunat <br />
							<span className="text-primary">Al Zenit</span>
						</h2>
						<p className="text-sm text-gray-400">
							Solusi sunat modern, aman, dan nyaman untuk keluarga Anda.
						</p>
					</div>

					<div>
						<h3 className="text-lg font-semibold text-white mb-4">Menu</h3>
						<ul className="space-y-2 text-sm">
							<li>
								<Link
									href="#home"
									className="hover:text-primary transition-colors">
									Beranda
								</Link>
							</li>
							<li>
								<Link
									href="#services"
									className="hover:text-primary transition-colors">
									Layanan
								</Link>
							</li>
							<li>
								<Link
									href="#about"
									className="hover:text-primary transition-colors">
									Tentang Kami
								</Link>
							</li>
							<li>
								<Link
									href="#booking"
									className="hover:text-primary transition-colors">
									Kontak
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="text-lg font-semibold text-white mb-4">Layanan</h3>
						<ul className="space-y-2 text-sm">
							<li>Sunat Klem</li>
							<li>Sunat Laser</li>
							<li>Sunat Stapler</li>
							<li>Sunat Gemuk</li>
							<li>Sunat Dewasa</li>
						</ul>
					</div>

					<div>
						<h3 className="text-lg font-semibold text-white mb-4">
							Sosial Media
						</h3>
						<div className="flex space-x-4">
							<Link
								href="#"
								className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-colors">
								<Instagram className="h-5 w-5" />
							</Link>
							<Link
								href="#"
								className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-colors">
								<Facebook className="h-5 w-5" />
							</Link>
							<Link
								href="#"
								className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-colors">
								<Twitter className="h-5 w-5" />
							</Link>
						</div>
					</div>
				</div>

				<div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
					<p>
						&copy; {new Date().getFullYear()} Rumah Sunat Al Zenit. All rights
						reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
