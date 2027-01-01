import HTMLIcon from "../components/icons/HTML.astro";
import JavascriptIcon from "../components/icons/Javascript.astro";
import CSSIcon from "../components/icons/CSS.astro";
import LaravelIcon from "../components/icons/Laravel.astro";
import BootstrapIcon from "../components/icons/Bootstrap.astro";
import JQueryIcon from "../components/icons/JQuery.astro";
import PostgresIcon from "../components/icons/Postgres.astro";
import PHPIcon from "../components/icons/PHP.astro";
import MySQLIcon from "../components/icons/MySQL.astro";
import GitLabIcon from "../components/icons/GitLab.astro";
import DockerIcon from "../components/icons/Docker.astro";
import GitIcon from "../components/icons/Git.astro";
import NodeJsIcon from "../components/icons/NodeJs.astro";
import GrafanaIcon from "../components/icons/Grafana.astro";
import RedisIcon from "../components/icons/Redis.astro";
import SymfonyIcon from "../components/icons/Symfony.astro";
import NestJSIcon from "../components/icons/NestJS.astro";
import ExpressIcon from "../components/icons/Express.astro";
import TypeScriptIcon from "../components/icons/TypeScript.astro";
import VueIcon from "../components/icons/Vue.astro";
import AngularIcon from "../components/icons/Angular.astro";
import RabbitMQIcon from "../components/icons/RabbitMQ.astro";
import KubernetesIcon from "../components/icons/Kubernetes.astro";
import TailwindIcon from "../components/icons/Tailwind.astro";
import SonarQubeIcon from "../components/icons/SonarQube.astro";
import CodeIgniterIcon from "../components/icons/CodeIgniter.astro";
import MongoDBIcon from "../components/icons/MongoDB.astro";
import FlutterIcon from "../components/icons/Flutter.astro";
import type { Technology } from "./types";

const TAGS = {
  HTML: { name: "HTML", class: "", icon: HTMLIcon },
  Javascript: { name: "JavaScript", class: "", icon: JavascriptIcon },
  CSS: { name: "CSS", class: "", icon: CSSIcon },
  Laravel: { name: "Laravel", class: "", icon: LaravelIcon },
  Bootstrap: { name: "Bootstrap", class: "", icon: BootstrapIcon },
  JQuery: { name: "jQuery", class: "", icon: JQueryIcon },
  PostgreSQL: { name: "PostgreSQL", class: "", icon: PostgresIcon },
  PHP: { name: "PHP", class: "", icon: PHPIcon },
  MySQL: { name: "MySQL", class: "", icon: MySQLIcon },
  GitLab: { name: "GitLab", class: "", icon: GitLabIcon },
  Docker: { name: "Docker", class: "", icon: DockerIcon },
  Git: { name: "Git", class: "", icon: GitIcon },
  NodeJs: { name: "Node.js", class: "", icon: NodeJsIcon },
  Grafana: { name: "Grafana", class: "", icon: GrafanaIcon },
  Redis: { name: "Redis", class: "", icon: RedisIcon },
  Symfony: { name: "Symfony", class: "", icon: SymfonyIcon },
  NestJS: { name: "NestJS", class: "", icon: NestJSIcon },
  Express: { name: "Express", class: "", icon: ExpressIcon },
  TypeScript: { name: "TypeScript", class: "", icon: TypeScriptIcon },
  Vue: { name: "Vue", class: "", icon: VueIcon },
  Angular: { name: "Angular", class: "", icon: AngularIcon },
  RabbitMQ: { name: "RabbitMQ", class: "", icon: RabbitMQIcon },
  Kubernetes: { name: "Kubernetes", class: "", icon: KubernetesIcon },
  Tailwind: { name: "Tailwind", class: "", icon: TailwindIcon },
  SonarQube: { name: "SonarQube", class: "", icon: SonarQubeIcon },
  CodeIgniter: { name: "CodeIgniter", class: "", icon: CodeIgniterIcon },
  MongoDB: { name: "MongoDB", class: "", icon: MongoDBIcon },
  Flutter: { name: "Flutter", class: "", icon: FlutterIcon },
} satisfies Record<string, Technology>;

export default TAGS;
