import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

export default function Lab6() {
  return (
    <div id="wd-lab6" className="max-w-3xl space-y-6 p-4">
      <h2 className="text-2xl font-bold">Lab 6: MongoDB and Mongoose</h2>
      <Connection />
      <hr />
      <Todos />
      <hr />
      <Users />
    </div>
  );
}
