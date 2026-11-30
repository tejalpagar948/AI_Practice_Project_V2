import dotenv from "dotenv";

let loaded = false;

export function LoadEnv() {
  if (loaded) return;
  dotenv.config();
  loaded = true;
}
