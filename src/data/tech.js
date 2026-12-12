import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiGithub,
  SiDocker,
  SiVisualstudiocode,
  SiPostman,
  SiFigma,
  SiRedux,
} from "react-icons/si";
import { TbApi, TbHierarchy2 } from "react-icons/tb";

/**
 * Technology registry: official brand marks (Simple Icons via react-icons)
 * and brand colours (null = monochrome mark that follows the text colour, so it
 * stays visible in both themes). LiveKit isn't in Simple Icons, so its official mark
 * is served from /public/logos/livekit.png.
 */
export const tech = {
  react: { name: "React.js", Icon: SiReact, color: "#61DAFB" },
  nextjs: { name: "Next.js", Icon: SiNextdotjs, color: null },
  javascript: { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  html: { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  css: { name: "CSS3", Icon: SiCss3, color: "#1572B6" },
  tailwind: { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  redux: { name: "Redux", Icon: SiRedux, color: "#764ABC" },
  // React's built-in state-sharing API has no brand mark; a tree glyph in React blue.
  contextapi: { name: "Context API", Icon: TbHierarchy2, color: "#61DAFB" },
  nodejs: { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  express: { name: "Express.js", Icon: SiExpress, color: null },
  python: { name: "Python", Icon: SiPython, color: "#3776AB" },
  rest: { name: "REST APIs", Icon: TbApi, color: "rgb(var(--accent))" },
  postgresql: { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  mysql: { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  git: { name: "Git", Icon: SiGit, color: "#F05032" },
  github: { name: "GitHub", Icon: SiGithub, color: null },
  docker: { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  vscode: { name: "VS Code", Icon: SiVisualstudiocode, color: "#007ACC" },
  postman: { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
  livekit: { name: "LiveKit", image: "/logos/livekit.png", color: "#1FD5F9" },
  figma: { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
};
