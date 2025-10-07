import "@testing-library/jest-dom";
import { webcrypto } from "node:crypto";

const crypto = webcrypto as unknown as Crypto;

Object.defineProperty(globalThis, "crypto", {
  value: crypto,
  configurable: true
});

if (typeof window !== "undefined") {
  Object.defineProperty(window, "crypto", {
    value: crypto,
    configurable: true
  });
}
