import { useState } from "react";
import { CicloClase } from "./estudios/components/CicloClase";
import CicloFuncional from "./estudios/components/CicloFuncional";

function App() {
	const [show, setShow] = useState(true);
	const [start, setStart] = useState(5);
	return (
		<div
			style={{ fontFamily: "system-ui", padding: 16, display: "grid", gap: 16 }}
		>
			{/* <ListOfUsers />
			<Toaster position="top-center" richColors /> */}
			<h2>Ciclos de vida de los componentes</h2>
			<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
				<button onClick={() => setShow((prev) => !prev)}>
					{show ? "Desmontar" : "Montar"}
				</button>
				<button onClick={() => setStart((n) => n + 5)}>+5 a start</button>
				<button onClick={() => setStart(0)}>Reiniciar</button>
			</div>
			{show && (
				<div
					style={{
						display: "grid",
						gap: 16,
						gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
					}}
				>
					<CicloClase title="De Clase" start={start} />
					<CicloFuncional title="Funcional" start={start} />
				</div>
			)}
		</div>
	);
}

export default App;
