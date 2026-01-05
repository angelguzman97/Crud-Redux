import { Card, TextInput, Title } from "@tremor/react";
import type React from "react";
import { useState } from "react";
import { useUserActions } from "../hooks/useUserActions";
import { Badge } from "./Badge";
import type { UserWithId } from "../store/users/slice";

export function CreateNewUser({user, onFinish}: {user?: UserWithId, onFinish?: () => void}) {
	const { addUser, editUser } = useUserActions();

	const [result, setResult] = useState<"ok" | "ko" | null>(null);

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		const formData = new FormData(form);
		setResult(null);

		const name = formData.get("name") as string;
		const email = formData.get("email") as string;
		const github = formData.get("github") as string;

		if (!name || !email || !github) {
			return setResult("ko");
		}

		if(user){
			editUser({id: user.id, name, email, github});
			onFinish?.();
		}else{
					addUser({ name, email, github });
					form.reset();

		}
		return setResult("ok");
	};

	return (
		<Card
			style={{ marginTop: "16px", width: 320 }}
			className="justify-center m-auto"
		>
			<Title>Create New User</Title>
			<form onSubmit={handleSubmit}>
				<TextInput name="name" placeholder="Aqui el nombre" />
				<TextInput name="email" placeholder="Aqui el email" />
				<TextInput name="github" placeholder="Aqui el github" />

				<div>
					<button
						type="submit"
						className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
						style={{ marginTop: "16px" }}
					>
						Create user
					</button>
					<span>
						{result === "ok" && (
							<Badge variant={"success"}>Guardado correctamente</Badge>
						)}
						{result === "ko" && (
							<Badge variant={"error"}>Error con los campos</Badge>
						)}
					</span>
				</div>
			</form>
		</Card>
	);
}
