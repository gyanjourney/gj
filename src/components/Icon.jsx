'use client'
import {
  Code, Network, Cpu, Terminal, SquareCode, Hexagon, Atom,
  GraduationCap, Target, Brain, Compass, Zap, Lightbulb,
  BookOpen, Star, Heart, Landmark,
} from "lucide-react";
import {
  YoutubeIcon, InstagramIcon, FacebookIcon, LinkedinIcon, GithubIcon,
} from "./BrandIcons";

// Central lookup so data/content.js can reference icons by plain string
// keys instead of importing components directly.
const iconMap = {
  code: Code,
  network: Network,
  cpu: Cpu,
  terminal: Terminal,
  "square-code": SquareCode,
  hexagon: Hexagon,
  atom: Atom,
  "graduation-cap": GraduationCap,
  youtube: YoutubeIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  github: GithubIcon,
  "book-open": BookOpen,
  star: Star,
  heart: Heart,
  landmark: Landmark,
  target: Target,
  brain: Brain,
  compass: Compass,
  zap: Zap,
  lightbulb: Lightbulb,
};

export default function Icon({ name, size = 20, ...rest }) {
  const Cmp = iconMap[name] || Code;
  return <Cmp size={size} {...rest} />;
}
