import path from "node:path";

export const resolveFromRoot = (dir: string) =>
  path.resolve(__dirname, "..", dir);

export const alias = {
  "@": resolveFromRoot("src"),
  "@agents": resolveFromRoot("src/agents"),
  "@components": resolveFromRoot("src/components"),
  "@pages": resolveFromRoot("src/pages"),
  "@hooks": resolveFromRoot("src/hooks"),
  "@data": resolveFromRoot("src/data"),
  "@styles": resolveFromRoot("src/styles"),
  "@lib": resolveFromRoot("src/lib"),
  "@config": resolveFromRoot("config")
};
