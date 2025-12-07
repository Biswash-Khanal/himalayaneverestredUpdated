"use client";

import { useEffect } from "react";

export default function ElfsightWhatsappChat() {
	useEffect(() => {
		const script = document.createElement("script");
		script.src = "https://elfsightcdn.com/platform.js";
		script.async = true;
		document.body.appendChild(script);

		return () => {
			document.body.removeChild(script);
		};
	}, []);

	return (
		<div
			className="elfsight-app-61a7a701-bcc5-438c-9a48-e26cb603012e"
			data-elfsight-app-lazy
		/>
	);
}
