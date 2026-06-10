import React from 'react';
import {
  ShieldAlert,
  Sparkles,
  Sparkle,
  Droplet,
  Flame,
  Activity,
  Sun,
  TrendingUp,
  HeartPulse,
  Smile,
  Award,
  Cpu,
  ShieldCheck,
  DollarSign,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  X,
  Menu,
  Check,
  Calendar,
  User,
  MessageSquare,
  ArrowRight,
  ArrowUp,
  MessageCircle
} from 'lucide-react';

const icons = {
  ShieldAlert,
  Sparkles,
  Sparkle,
  Droplet,
  Flame,
  Activity,
  Sun,
  TrendingUp,
  HeartPulse,
  Smile,
  Award,
  Cpu,
  ShieldCheck,
  DollarSign,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  X,
  Menu,
  Check,
  Calendar,
  User,
  MessageSquare,
  ArrowRight,
  ArrowUp,
  MessageCircle,
};

export type IconName = keyof typeof icons;

interface IconProps extends React.ComponentPropsWithoutRef<'svg'> {
  name: string;
  className?: string;
  size?: number | string;
}

export const Icon: React.FC<IconProps> = ({ name, className = '', size, ...props }) => {
  const IconComponent = icons[name as IconName];
  if (!IconComponent) {
    // Fallback to Sparkles if not found
    return <Sparkles className={className} size={size} {...props} />;
  }
  return <IconComponent className={className} size={size} {...props} />;
};
