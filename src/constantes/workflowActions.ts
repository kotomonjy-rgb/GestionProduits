import {
  Check,
  CircleX,
  Undo2,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";

export interface WorkflowActionItem {
  Code_badge: string;
  EtatStart: number;
  EtatEnd: number;
  Action: string;
  Icone: string;
  Couleur: string;
}

export const ICON_BY_KEY: Record<string, LucideIcon> = {
  Valider: Check,
  Refuser: CircleX,
  Retour: Undo2,
};

export const COLOR_BY_KEY: Record<string, string> = {
  Valider: "text-green-700 hover:bg-green-100",
  Refuser: "text-red-600 hover:bg-red-50",
  Retour: "text-slate-600 hover:bg-slate-100",
};

export const DEFAULT_ACTION_COLOR = "text-slate-700 hover:bg-slate-100";
export const DEFAULT_ACTION_ICON = HelpCircle;