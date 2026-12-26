import AboutImageCard from "../components/AboutImageCard";
import { useState } from "react";

const About = (props) => {
	const [aboutImageProps] = useState([
		{
			imgUrl: "/assets/image 41.svg",
			docTitle: "ML Risk Screening",
			description: "Preliminary risk checks for five conditions from lab reports or chest X-rays",
		},
		{
			imgUrl: "/assets/image 42.svg",
			docTitle: "Nearby Hospitals",
			description: "Find hospitals within 5 km with ratings, contacts, and Google Maps directions",
		},
		{
			imgUrl: "/assets/image 43.svg",
			docTitle: "Voice Symptom Notes",
			description: "Record short audio notes stored in MongoDB GridFS for later review",
		},
	]);

	return (
		<section
			className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24"
			id="About"
			ref={props.AboutSection}
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header Section */}
				<div className="text-center mb-16">
					<div className="inline-block px-4 py-2 bg-[#00A0AA]/10 rounded-full mb-6">
						<span className="text-[#00A0AA] font-semibold text-sm uppercase tracking-wide">
							About SmartClinic
						</span>
					</div>
					<h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
						Simple, Accessible{" "}
						<span className="text-[#00A0AA] bg-gradient-to-r from-[#00A0AA] to-[#00C5D1] bg-clip-text text-transparent">
							Preliminary Screening
						</span>
					</h2>
					<div className="max-w-4xl mx-auto">
						<p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
							SmartClinic pairs five machine learning models with
							nearby hospital discovery so users can quickly check
							common health risk factors and locate qualified
							medical care. Always consult a licensed doctor for a
							confirmed diagnosis.
						</p>
					</div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
					{aboutImageProps.map((detail, index) => {
						return (
							<div
								key={index}
								className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2"
							>
								<AboutImageCard
									imgUrl={detail.imgUrl}
									docTitle={detail.docTitle}
									description={detail.description}
								/>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default About;
