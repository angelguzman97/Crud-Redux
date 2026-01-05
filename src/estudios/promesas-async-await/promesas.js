function getUser(id) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (id <= 0) reject("ID inválido");
			else resolve({ id, name: "Angel" });
		}, 1000);
	});
}

function getPosts(userId) {
	return new Promise((resolve) => {
		setTimeout(
			() => resolve([`Post1 de ${userId}`, `Post2 de ${userId}`]),
			1000,
		);
	});
}

function getComments(postId) {
	return new Promise((resolve) => {
		setTimeout(() => resolve([`Comentario en ${postId}`]), 500);
	});
}

async function main() {
	try {
		const user = await getUser(1);
		console.log("Usuario: ", user);

		const posts = await getPosts(user.id);
		console.log("Post: ", posts);

		const coments = await Promise.all(posts.map((post) => getComments(post)));
		console.log("Comentarios: ", coments);
	} catch (err) {
		console.log("Error: ", err);
	}
}

// main();

function getProducts() {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve([
				{ id: 1, name: "Laptop" },
				{ id: 2, name: "Mouse" },
				{ id: 3, name: "Teclado" },
			]);
		}, 1000);
	});
}

function getPrice(productId) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (productId === 2) reject("Error: precio no disponible para el Mouse");
			else resolve(`Precio del producto ${productId}: $${productId * 100}`);
		}, 800);
	});
}

async function products() {
	try {
		const productsAll = await getProducts();
		console.log("Prodcutos: ", productsAll);
		const prices = await Promise.all(
			productsAll.map((price) => getPrice(price.id)),
		);
        console.log(prices);
        
	} catch (err) {
		console.log("Error: ", err);
	}
}

// products();

async function products2() {
  try {
    const productsAll = await getProducts();
    console.log("Productos:", productsAll);

    const prices = await Promise.allSettled(
      productsAll.map((product) => getPrice(product.id))
    );

    prices.forEach((result, index) => {
      if (result.status === "fulfilled") {
        console.log(`✔️ ${productsAll[index].name}: ${result.value}`);
      } else {
        console.error(`❌ ${productsAll[index].name}: ${result.reason}`);
      }
    });

  } catch (err) {
    console.log("Error general:", err);
  }
}

// products2();

