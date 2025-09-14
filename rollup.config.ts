import typescript from "@rollup/plugin-typescript";
import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import peerDeps from "rollup-plugin-peer-deps-external";
import postcss from "rollup-plugin-postcss";
import { dts } from "rollup-plugin-dts";

// agrega import global styles para componentes, ej: import "src/styles/global.scss";

export default [
  {
    input: "src/index.ts", // entry point of your library
    output: [
      { file: "dist/cjs/index.js", format: "cjs", sourcemap: true }, // generate commonjs bundle
      { file: "dist/esm/index.js", format: "esm", sourcemap: true }, // generate ecma script module bundle
    ],
    plugins: [
      peerDeps(), // handle peer dependencies in your library
      resolve({ extensions: [".mjs", ".js", ".jsx", ".json", ".ts", ".tsx"] }), // resolve(), // resolve node_modules
      postcss({
        modules: true, // Mantiene los módulos CSS encapsulados por componente
        extract: false, // Extraer o no extrae (true/false) a un archivo CSS global separado
        minimize: true, // Minimizar o no minimizar (true/false) el CSS generado
        // use: ["sass"], // Usar el compilador `sass`
        use: {
          //   sass: { data: '@import "./src/styles/global.scss";' },
          sass: {
            // dart-sass options
            loadPaths: ["./src/styles"], // permite @use "variables";
            quietDeps: true,
          },
          stylus: null,
          less: null,
        },
        plugins: [require("autoprefixer")],
      }), // handle css related stuff
      commonjs(), // convert commonjs to esm
      typescript(), // handle typescript related stuff
      terser(), // handle the minification of the library
    ],
    external: ["react", "react-dom", "react/jsx-runtime"],
  },
  {
    input: "src/index.ts", // entry point of your library for types
    output: [{ file: "dist/index.d.ts", format: "es" }], // generate types
    plugins: [dts()], // handle typescript related stuff
    external: [/\.(css|scss)$/], // exclude css & scss files from types
  },
];
