import { SolanaProvider } from "@solana/react-hooks";
import { PropsWithChildren } from "react";
import { autoDiscover, createClient } from "@solana/client";

const client = createClient({
  endpoint: "http://localhost:8899",
  websocketEndpoint: "ws://localhost:8900",
  walletConnectors: autoDiscover(),
});

// this my program id in lib.rs 9BGCPMZ1zhN64RdYtM2yX3fKJFg5fKhtVHuzGabc3yyU

export const VAULT_PROGRAM_ID = "D6MVrzKEi6FaLr6PJUHrdrRQq994yiwzndrtcBUQEtBg";

export function Providers({ children }: PropsWithChildren) {
  return <SolanaProvider client={client}>{children}</SolanaProvider>;
}
