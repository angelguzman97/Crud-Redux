import { useAppDispatch } from "../hooks/store";
import {
	addNewUser,
	deleteUserById,
	updateUser,
	type User,
	type UserId,
	type UserWithId
} from "../store/users/slice";
export const useUserActions = () => {
	const dispatch = useAppDispatch();

	const addUser = ({ name, email, github }: User) => {
		dispatch(addNewUser({ name, email, github }));
	};

	const removeUser = (id: UserId) => {
		dispatch(deleteUserById(id));
	};
	const editUser = (user: UserWithId) => {
		dispatch(updateUser(user));
	};

	return { removeUser, addUser, editUser };
};
