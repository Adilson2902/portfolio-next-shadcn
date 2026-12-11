import {
  Bot,
  Box,
  Calculator,
  Globe,
  Layers,
  PanelsTopLeft,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconId } from "@/lib/services";

export const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  globe: Globe,
  box: Box,
  calculator: Calculator,
  panels: PanelsTopLeft,
  bot: Bot,
  smartphone: Smartphone,
  layers: Layers,
};

export interface ServiceIconProps {
  iconId: ServiceIconId;
  size?: number;
  className?: string;
}

export function ServiceIcon({
  iconId,
  size = 22,
  className,
}: ServiceIconProps) {
  const Icon = SERVICE_ICONS[iconId];
  return <Icon size={size} className={className} aria-hidden="true" />;
}
