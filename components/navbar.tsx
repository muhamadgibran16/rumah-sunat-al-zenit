"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
	const [isOpen, setIsOpen] = React.useState(false);

	return (
		<nav className="fixed w-full z-50 glass border-b border-white/10">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					<div className="flex-shrink-0">
						<Link
							href="/"
							className="text-2xl font-bold text-primary font-sans tracking-tight">
							Al Zenit
						</Link>
					</div>
					<div className="hidden md:block">
						<div className="ml-10 flex items-baseline space-x-8">
							<NavLink href="#home">Beranda</NavLink>
							<NavLink href="#services">Layanan</NavLink>
							<NavLink href="#facilities">Fasilitas</NavLink>
							<NavLink href="#contact">Kontak</NavLink>
							<Link
								href="#booking"
								className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-all font-medium text-sm">
								Booking Online
							</Link>
						</div>
					</div>
					<div className="md:hidden">
						<button
							onClick={() => setIsOpen(!isOpen)}
							className="text-gray-600 hover:text-primary focus:outline-none">
							{isOpen ? (
								<X className="h-6 w-6" />
							) : (
								<Menu className="h-6 w-6" />
							)}
						</button>
					</div>
				</div>
			</div>

			{/* Mobile menu */}
			{isOpen && (
				<div className="md:hidden absolute w-full glass border-b border-white/10">
					<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
						<MobileNavLink href="#home" onClick={() => setIsOpen(false)}>
							Beranda
						</MobileNavLink>
						<MobileNavLink href="#services" onClick={() => setIsOpen(false)}>
							Layanan
						</MobileNavLink>
						<MobileNavLink href="#facilities" onClick={() => setIsOpen(false)}>
							Fasilitas
						</MobileNavLink>
						<MobileNavLink href="#contact" onClick={() => setIsOpen(false)}>
							Kontak
						</MobileNavLink>
						<Link
							href="#booking"
							onClick={() => setIsOpen(false)}
							className="block w-full text-center bg-primary text-white px-3 py-2 rounded-md text-base font-medium hover:bg-primary/90 mt-4">
							Booking Online
						</Link>
					</div>
				</div>
			)}
		</nav>
	);
}

function NavLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<Link
			href={href}
			className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
			{children}
		</Link>
	);
}

function MobileNavLink({
	href,
	onClick,
	children,
}: {
	href: string;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<Link
			href={href}
			onClick={onClick}
			className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
			{children}
		</Link>
	);
}
