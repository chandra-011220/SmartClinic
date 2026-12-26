const CarousalPage = (props) => {
	const steps = [
		{
			number: "01",
			title: "Enter Report or Upload X-Ray",
			description:
				"Choose one of five supported conditions and enter your lab parameters or upload a chest X-ray image.",
		},
		{
			number: "02",
			title: "View Preliminary ML Result",
			description:
				"Our Flask API runs the matching scikit-learn or TensorFlow/Keras model and returns an immediate preliminary risk output.",
		},
		{
			number: "03",
			title: "Find Nearby Hospitals",
			description:
				"Browse nearby healthcare facilities powered by Google Places API with ratings, phone numbers, and Google Maps directions.",
		},
	];

	return (
		<section
			className="py-16 lg:py-20"
			id="CarousalPage"
			ref={props.Carousalpagesection}
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12">
					<div className="inline-block px-4 py-2 bg-[#00A0AA]/10 rounded-full mb-4">
						<span className="text-[#00A0AA] font-semibold text-sm uppercase tracking-wide">
							How It Works
						</span>
					</div>
					<h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
						From Screening to Care in 3 Steps
					</h2>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto">
						SmartClinic is designed for preliminary awareness only —
						always follow up with a licensed medical professional.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{steps.map((step) => (
						<div
							key={step.number}
							className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
						>
							<span className="inline-block text-3xl font-extrabold text-[#00A0AA] mb-4">
								{step.number}
							</span>
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								{step.title}
							</h3>
							<p className="text-gray-600 leading-relaxed">
								{step.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default CarousalPage;
