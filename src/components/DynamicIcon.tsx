import React from "react";
import {
  Users,
  Inbox,
  MessageSquareText,
  Workflow,
  PhoneCall,
  Smartphone,
  Bot,
  Headset,
  Sparkles,
  ShieldCheck,
  UserCheck,
  BarChart3,
  ShoppingBag,
  Building2,
  Landmark,
  TrendingUp,
  MessageCircle,
  Megaphone,
  Globe,
  Share2,
  Mail,
  Link2,
  MousePointerClick,
  UserPlus,
  Layers,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Plane,
  Shield,
  Store,
  KeyRound,
  Lock,
  FileText,
  EyeOff,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Inbox,
  MessageSquareText,
  Workflow,
  PhoneCall,
  Smartphone,
  Bot,
  Headset,
  Sparkles,
  ShieldCheck,
  UserCheck,
  BarChart3,
  ShoppingBag,
  Building2,
  Landmark,
  TrendingUp,
  MessageCircle,
  Megaphone,
  Globe,
  Share2,
  Mail,
  Link2,
  MousePointerClick,
  UserPlus,
  Layers,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Plane,
  Shield,
  Store,
  KeyRound,
  Lock,
  FileText,
  EyeOff,
};

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Sparkles;
  return <Icon className={className} />;
}

export function getAccentClasses(accent: "blue" | "purple" | "cyan" | "navy") {
  switch (accent) {
    case "purple":
      return {
        bg: "bg-brand-purple-50",
        text: "text-brand-purple-600",
        border: "border-brand-purple-100",
      };
    case "cyan":
      return {
        bg: "bg-brand-cyan-50",
        text: "text-brand-cyan-600",
        border: "border-brand-cyan-500/20",
      };
    case "navy":
      return {
        bg: "bg-slate-100",
        text: "text-navy-900",
        border: "border-slate-200",
      };
    case "blue":
    default:
      return {
        bg: "bg-electric-50",
        text: "text-electric-600",
        border: "border-electric-100",
      };
  }
}
