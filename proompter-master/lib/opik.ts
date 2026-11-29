import { Opik } from "opik";

/**
 * Opik client configuration.
 * Uses the OPik API key from environment variables to avoid hard‑coding secrets.
 * The client is exported for use throughout the application.
 */
const client = new Opik({
  apiKey: process.env.OPIK_API_KEY || "",
  apiUrl: "https://www.comet.com/opik/api",
  projectName: "proompter",
  workspaceName: "ivan-top",
});

export default client;
