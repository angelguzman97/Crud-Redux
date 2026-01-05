// 1. Obtener usuario
function getUser(id) {
	return new Promise((resolve) => {
		setTimeout(() => resolve({ id, name: "Angel" }), 500);
	});
}

// 2. Obtener pedidos del usuario
function getOrders(userId) {
	return new Promise((resolve) => {
		setTimeout(() => {
			if (userId <= 0) throw new Error("Usuario inválido");
			resolve([
				{ id: 101, product: "Laptop" },
				{ id: 102, product: "Mouse" },
				{ id: 103, product: "Teclado" },
			]);
		}, 500);
	});
}

// 3. Obtener detalle del pedido
function getOrderDetail(orderId) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (orderId === 102)
				return reject("❌ Error: No se pudo obtener detalle del Mouse");
			resolve({ orderId, status: "Enviado" });
		}, 800);
	});
}

async function mainSettled() {
	try {
		const user = await getUser(1);
		console.log("Usuario:", user);

		const orders = await getOrders(user.id);
		console.log("Pedidos:", orders);

		const details = await Promise.allSettled(
			orders.map((o) => getOrderDetail(o.id)),
		);

		details.forEach((result, index) => {
			if (result.status === "fulfilled") {
				console.log(`✔️ Pedido ${orders[index].product}:`, result.value);
			} else {
				console.error(`❌ Pedido ${orders[index].product}:`, result.reason);
			}
		});
	} catch (err) {
		console.error("Error general:", err);
	}
}

mainSettled();
