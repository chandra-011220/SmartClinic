import { useState } from "react";
import Mapper from "../components/Mapper";
import { useNavigate } from "react-router-dom";

const Footer = (props) => {
	// const [user,setUser] = useState();
	const navigate = useNavigate();

	const navigateToHospitals = () => {
		navigate("/hospitals");
	};

	const [diagnoseDetails] = useState([
		{ name: "COVID-19", link: "/diagnoses" },
		{ name: "Pneumonia", link: "/diagnoses" },
		{ name: "Diabetes", link: "/diagnoses" },
		{ name: "Thyroid", link: "/diagnoses" },
		{ name: "Breast Cancer", link: "/diagnoses" },
	]);
	const [healthCheckUp] = useState([
		{ name: "ML Screening", link: "/diagnoses" },
		{ name: "Nearby Hospitals", link: "/hospitals" },
		{ name: "Contact Us", link: "#ConnectWithUs" },
	]);
	const [departments] = useState([
		{ name: "Sign Up", link: "/signup" },
		{ name: "Login", link: "/login" },
	]);
	const [socials] = useState([
		{ name: "Preliminary Only", link: "#About" },
		{ name: "Not Medical Advice", link: "#About" },
	]);

	const handleFocus = () => {
		props.MessageNameSection.current.focus();
	};

	return (
		<section
			className="bg-[#18A0A9] text-[#FFFFFF]  py-[100px] !w-[100%]"
			id="Footer"
			ref={props.FooterSection}
		>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:flex xl:flex justify-around text-start">
				<div className="flex flex-col m-[20px]">
					<span className="flex  mb-[10px] font-semibold text-[24px]">
						{" "}
						<img
							src="assets/healthcare 1(1).svg"
							alt=""
							className="mr-[18px]"
						/>
						SmartClinic
					</span>
					<button
						className="flex border-[1px] border-[#FFFFFF] p-[10px] rounded-xl py-[15px] my-[10px]"
						onClick={navigateToHospitals}
					>
						<img
							src="/assets/Vector(17).svg"
							alt=""
							className="mr-[18px]"
						/>
						Find Hospitals
					</button>
					<button
						className="flex border-[1px] border-[#FFFFFF] p-[10px] rounded-xl py-[15px] my-[10px] "
						onClick={handleFocus}
					>
						<img
							src="assets/mail_FILL0_wght200_GRAD0_opsz24.svg"
							alt=""
							className="mr-[18px] text-[#FFFFFF] w-[18px] "
						/>
						Message us
					</button>
				</div>
				<div className="m-[20px]">
					<p className="font-semibold text-[20px]">SCREENING</p>
					<ul>
						<Mapper
							list={diagnoseDetails}
							tag={"li"}
							style={"font-medium text-[18px]"}
						/>
					</ul>
				</div>
				<div className="m-[20px]">
					<p className="font-semibold text-[20px]">FEATURES</p>
					<ul>
						<Mapper
							list={healthCheckUp}
							tag={"li"}
							style={"font-medium text-[18px]"}
						/>
					</ul>
				</div>
				<div className="m-[20px]">
					<p className="font-semibold text-[20px]">ACCOUNT</p>
					<ul>
						<Mapper
							list={departments}
							tag={"li"}
							style={"font-medium text-[18px]"}
						/>
					</ul>
				</div>
				<div className="m-[20px]">
					<p className="font-semibold text-[20px]">DISCLAIMER</p>
					<ul>
						<Mapper
							list={socials}
							tag={"li"}
							style={"font-medium text-[18px]"}
						/>
					</ul>
				</div>
			</div>
		</section>
	);
};

export default Footer;
