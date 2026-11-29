import { useCurrentAnimal } from "@/entities/animal/data/queries";
import { Navigate } from "react-router";
import { useT } from "@/shared/i18n";

function StartGate() {
  const t = useT();
  const { data, isLoading } = useCurrentAnimal();

  if (isLoading) {
    return <div className="min-h-app-100 flex items-center justify-center">{t.common.loading}</div>;
  }

  if (data) {
    return <Navigate to="/home" replace />;
  }

  return <Navigate to="/prologue" replace />;
}

export default StartGate;