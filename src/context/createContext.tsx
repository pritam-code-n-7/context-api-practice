import type { TContext } from "@/types/context";
import { createContext } from "react";

const appContext = createContext<TContext | null>(null);

export default appContext;