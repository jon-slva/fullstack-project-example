// Side-effect CSS imports (like Tailwind's globals.css)
declare module '*.css';
declare module '*.scss';
declare module '*.sass';

// CSS Modules (files that export class name objects)
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}
