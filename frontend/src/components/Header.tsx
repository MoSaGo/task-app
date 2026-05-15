import { useAuthContext } from "@/context/AuthContext";
import Button from "./Button";

export default function Header() {
  const { user, logout } = useAuthContext();

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-lg font-semibold">
        Tasks App
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-lg text-gray-600 font-bold capitalize">
          Welcome {user?.first_name}
        </span>

        <Button onClick={logout}>
          Logout
        </Button>
      </div>
    </div>
  );
}