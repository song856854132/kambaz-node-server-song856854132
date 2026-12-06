import axios from "axios";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";
const LAB6_API = `${HTTP_SERVER}/lab6`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export interface Lab6Status {
  mongo: boolean;
  database: string;
  readyState?: number;
  note?: string;
}

export interface Lab6Todo {
  _id: string;
  title: string;
  completed: boolean;
  description?: string;
}

export interface Lab6User {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  section?: string;
}

export const getStatus = async (): Promise<Lab6Status> => {
  const { data } = await axios.get(`${LAB6_API}/status`);
  return data;
};

export const findAllTodos = async (): Promise<Lab6Todo[]> => {
  const { data } = await axios.get(`${LAB6_API}/todos`);
  return data;
};

export const findCompletedTodos = async (): Promise<Lab6Todo[]> => {
  const { data } = await axios.get(`${LAB6_API}/todos?completed=true`);
  return data;
};

export const findTodoById = async (id: string): Promise<Lab6Todo> => {
  const { data } = await axios.get(`${LAB6_API}/todos/${id}`);
  return data;
};

export const createTodo = async (todo: Partial<Lab6Todo>): Promise<Lab6Todo> => {
  const { data } = await axios.post(`${LAB6_API}/todos`, todo);
  return data;
};

export const updateTodo = async (id: string, todo: Partial<Lab6Todo>): Promise<Lab6Todo> => {
  const { data } = await axios.put(`${LAB6_API}/todos/${id}`, todo);
  return data;
};

export const deleteTodo = async (id: string) => {
  const { data } = await axios.delete(`${LAB6_API}/todos/${id}`);
  return data;
};

export const findUsers = async (params?: { role?: string; name?: string }): Promise<Lab6User[]> => {
  const search = new URLSearchParams();
  if (params?.role) search.set("role", params.role);
  if (params?.name) search.set("name", params.name);
  const qs = search.toString();
  const { data } = await axios.get(qs ? `${USERS_API}?${qs}` : USERS_API);
  return data;
};

export const findUserById = async (id: string): Promise<Lab6User> => {
  const { data } = await axios.get(`${USERS_API}/${id}`);
  return data;
};
