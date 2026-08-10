import { createContext, useContext, useEffect, useState } from "react";

interface Environment {
  id: number;
  name: string;
  slug: string;
  description?: string;
  color?: string;
  is_default?: boolean;
  total_flags?: number;
  enabled_flags?: number;
}

interface EnvironmentContextType {
  environments: Environment[];
  selectedEnvironment: Environment | null;
  setSelectedEnvironment: (environment: Environment | null) => void;
}

const EnvironmentContext =
  createContext<EnvironmentContextType | undefined>(undefined);

export function EnvironmentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [environments, setEnvironments] = useState<Environment[]>([]);
  const [selectedEnvironment, setSelectedEnvironment] =
    useState<Environment | null>(null);

  useEffect(() => {
    loadEnvironments();
  }, []);

  const loadEnvironments = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/environments/"
      );

      const data = await response.json();

      setEnvironments(data);

      const savedId = localStorage.getItem("selectedEnvironmentId");

      if (savedId) {
        const savedEnvironment = data.find(
          (env: Environment) => env.id === Number(savedId)
        );

        if (savedEnvironment) {
          setSelectedEnvironment(savedEnvironment);
          return;
        }
      }

      const defaultEnvironment = data.find(
        (env: Environment) => env.is_default
      );

      if (defaultEnvironment) {
        setSelectedEnvironment(defaultEnvironment);
        localStorage.setItem(
          "selectedEnvironmentId",
          String(defaultEnvironment.id)
        );
      }
    } catch (error) {
      console.log("Failed to load environments", error);
    }
  };

  const handleSetEnvironment = (environment: Environment | null) => {
    setSelectedEnvironment(environment);

    if (environment) {
      localStorage.setItem(
        "selectedEnvironmentId",
        String(environment.id)
      );
    } else {
      localStorage.removeItem("selectedEnvironmentId");
    }
  };

  return (
    <EnvironmentContext.Provider
      value={{
        environments,
        selectedEnvironment,
        setSelectedEnvironment: handleSetEnvironment,
      }}
    >
      {children}
    </EnvironmentContext.Provider>
  );
}

export function useEnvironment() {
  const context = useContext(EnvironmentContext);

  if (!context) {
    throw new Error(
      "useEnvironment must be used inside EnvironmentProvider"
    );
  }

  return context;
}