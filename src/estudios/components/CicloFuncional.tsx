import { useEffect, useMemo, useState } from "react";

interface Props {
	title: string;
	start?: number;
}

const CicloFuncional = ({ title, start = 0 }: Props) => {
	//Se inicializa start en 0
	const [count, setCount] = useState<number>(start); //Estado local

	//Montaje
	useEffect(() => {
		console.log("[Funcional] Mount");
		const id = setInterval(() => {
			setCount((prev) => prev + 1);
		}, 1000);

		//Cleanup = Desmontaje
		return () => {
			console.log("[Funcional] Unmount");
			clearInterval(id);
		};
	}, []); //Se ejecuta una vez

	//Responder a cambios de props (start)
	useEffect(() => {
		setCount(start);
	}, [start]); //Actualización por dependecia (props)

	//Efectos por cambios de state/estados (count)
	useEffect(() => {
		document.title = `Funcional: ${count}`;
	}, [count]); //Actualización por dependecia (props)

	//Derivar valores costosos solo cuando cambien dependencias
	const isEvent = useMemo(() => count % 2 === 0, [count]);

	return (
		<div style={{ padding: 12, border: "1px solid #ddd", borderRadius: 12 }}>
			<h3>{title}</h3>
			<p>
				Conteo (Funcional): {count} - {isEvent ? "Par" : "Impar"}
			</p>
		</div>
	);
};

export default CicloFuncional;
