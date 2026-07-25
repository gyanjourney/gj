"use client";

import { Users, Play, Eye } from "lucide-react";
import useCountUp from "@/hooks/useCountUp";
import Reveal from "./Reveal";

function formatNumber(n) {
  return n.toLocaleString("en-US");
}

const ICON_MAP = {
  Users,
  Play,
  Eye,
};

export default function StatCard({ stat }) {
  const [ref, value] = useCountUp(stat.target);
  const IconComponent = ICON_MAP[stat.icon];

  return (
    <Reveal className="gj-stat-col">
      <div className="gj-stat-card">
        <div className="gj-stat-number" ref={ref}>
          {formatNumber(value)}
          {stat.suffix}
        </div>
        <div className="gj-stat-label">
          {IconComponent && <IconComponent className="gj-stat-icon" size={16} />}
          {stat.label}
        </div>
      </div>
    </Reveal>
  );
}
