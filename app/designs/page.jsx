import Link from "next/link";
import Barat from "../../components/templates/Barat";
import BoldMinimalist from "../../components/templates/BoldMinimalist";
import BotanicalSage from "../../components/templates/BotanicalSage";
import Mehndi from "../../components/templates/Mehndi";
import ModernArch from "../../components/templates/ModernArch";
import RomanticVellum from "../../components/templates/RomanticVellum";
import Walima from "../../components/templates/Walima";

const templates = [
	{ name: "Barat", Component: Barat },
	{ name: "Bold Minimalist", Component: BoldMinimalist },
	{ name: "Botanical Sage", Component: BotanicalSage },
	{ name: "Mehndi", Component: Mehndi },
	{ name: "Modern Arch", Component: ModernArch },
	{ name: "Romantic Vellum", Component: RomanticVellum },
	{ name: "Walima", Component: Walima },
];

export default function DesignsPage() {
	return (
		<div style={{ padding: "2rem" }}>
			<div style={{ position: "relative", marginBottom: "1.5rem" }}>
				<Link href="/" style={{ position: "absolute", top: 0, left: 0 }}>
					<button style={{ padding: "0.25rem 1rem", fontSize: "0.875rem", borderRadius: 6, border: "1px solid #d1d5db", background: "#f3f4f6", color: "#374151", cursor: "pointer" }}>
						Back to Home
					</button>
				</Link>
				<h1 style={{ fontSize: "2rem", margin: 0, textAlign: "center" }}>All Card Designs</h1>
			</div>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
				{templates.map(({ name, Component }) => (
					<div key={name} style={{ border: "1px solid #eee", borderRadius: 8, padding: 16, width: 320, background: "#fff" }}>
						<div style={{ marginBottom: 8, fontWeight: "bold", textAlign: "center" }}>{name}</div>
						<div style={{ transform: "scale(0.7)", transformOrigin: "top left", height: 350, overflow: "hidden", background: "#f9f9f9" }}>
							<Component data={{
								partner1: "Ayesha",
								partner2: "Ali",
								date: "12 December 2026",
								time: "7:00 PM",
								venue: "Pearl Continental",
								address: "Lahore, Pakistan",
								rsvp: "+92 300 1234567",
								accentColor: "#000000",
								template: name.toLowerCase().replace(/ /g, "")
							}} />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
