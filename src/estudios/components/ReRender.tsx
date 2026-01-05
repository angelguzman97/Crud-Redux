import React, { useState } from "react";

const ReRenderDemo = () => {
	const [count, setCount] = useState(0);

	console.log("🔄 Re-render del componente");

	return (
		<div>
			<p>Has hecho clic {count} veces</p>
			<button onClick={() => setCount(count + 1)}>+1</button>
		</div>
	);
};

export default ReRenderDemo;
