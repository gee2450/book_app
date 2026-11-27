import { useCurrentAnimal } from "@/entities/animal/data/queries";
import { Navigate } from "react-router";

function StartGate() {
  const { data, isLoading } = useCurrentAnimal();

  if (isLoading) {
    return <div className="min-h-app-100 flex items-center justify-center">로딩중...</div>;
  }

  if (data) {
    return <Navigate to="/home" replace />;
  }

  return <Navigate to="/prologue" replace />;
}

export default StartGate;