import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { About } from "@/components/about";
import { BookingSection } from "@/components/booking-section";
import { Footer } from "@/components/footer";

export default function Home() {
	return (
		<main className="min-h-screen bg-background text-foreground">
			<Navbar />
			<Hero />
			<Services />
			<About />
			<BookingSection />
			<Footer />
		</main>
	);
}
