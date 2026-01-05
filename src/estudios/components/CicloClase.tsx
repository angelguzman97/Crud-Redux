import React from "react";

//Tipos de props y state
interface Props {
	title: string;
	start?: number; //Opcional
}

interface State {
	count: number;
	tickId: ReturnType<typeof setInterval> | null; //id del intervalo tipado de forma segura.
}

export class CicloClase extends React.Component<Props, State> {
	state: State = {
		count: this.props.start ?? 0,
		tickId: null,
	};

	//Ejecuta solo una vez cuando se monta en el DOM
	componentDidMount(): void {
		console.log("[Clase] componentDidMount");

		//Intervalo que incrementa cada segundo
		const id = setInterval(() => {
			this.setState((prev) => ({ count: prev.count + 1 })); //Actualización basada en estado previo
		}, 1000);

		this.setState({ tickId: id }); //Se guarda el id para limpiar después.
	}

	//Se ejecuta despues de cada actualización. Cambio en props o state
	componentDidUpdate(prevProps: Props, prevState: State): void {
		console.log("[Clase] componentDidUpdate");
		//Si cambió la prop start, se reinicia el contador
		if (
			prevProps.start !== this.props.start &&
			this.props.start !== undefined
		) {
			this.setState({ count: this.props.start });
		}

		//Si cambió el contador se actualiza el titulo del documento
		if (prevState.count !== this.state.count) {
			document.title = `Clase: ${this.state.count}`;
		}
	}

	//Ejecuta justo antes de que el componente se desmonte del DOM
	componentWillUnmount(): void {
		console.log("[Clase] componentWillUnmount");
		if (this.state.tickId) {
			clearInterval(this.state.tickId);
		}
	}

	//Renderizar en la UI
	render(): React.ReactNode {
		const { title } = this.props;
		const { count } = this.state;
		return (
			<div>
				<h3>{title}</h3>
				<p>Conteo (Clase): {count}</p>
			</div>
		);
	}
}
