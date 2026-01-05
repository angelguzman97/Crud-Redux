import { configureStore, type Middleware } from "@reduxjs/toolkit";
import { toast } from "sonner";
import usersReducer, { rollbackUser } from "./users/slice";

// MiddleWare es una funcion que recupera el store, que devuelve una funcion que recupera un metodo next y que devuelve una funcion que recupera metodo action
const persistanceLocalStorageMiddleWare: Middleware =
	(store) => (next) => (action) => {
		next(action);
		localStorage.setItem("__redux__state__", JSON.stringify(store.getState()));
	};

const syncWithDatabaseMiddleware: Middleware =
	(store) => (next) => (action) => {
		const { type, payload } = action;
		const previousState = store.getState();

		//Fase 1
		// console.log("fase 1");
		// console.log({ type, payload });
		// console.log(store.getState());
		next(action);

		if (type === "users/deleteUserById") {
			const userIdToRemove = payload;
			const userToRemove = previousState.users.find(
				(user) => user.id === userIdToRemove,
			);
			fetch(`https://jsonplaceholder.typicode.com/users/${userIdToRemove}`, {
				method: "DELETE",
			})
				.then((res) => {
					if (res.ok) {
						console.log(res.ok);
						toast.success(`Usuario ${userIdToRemove} eliminado correctamente`);
						return;
					}
					throw new Error("Error al eliminar el usuario");
				})
				.catch((err) => {
					toast.error(`Error deleting user ${userIdToRemove}`);
					if (userToRemove) store.dispatch(rollbackUser(userToRemove));
					console.log(err);

					console.log("error");
				});
		}

		// console.log("fase 2");
		// console.log(store.getState());
	};

export const store = configureStore({
	reducer: {
		users: usersReducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware()
			.concat(persistanceLocalStorageMiddleWare)
			.concat(syncWithDatabaseMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
