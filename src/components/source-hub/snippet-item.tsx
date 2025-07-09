"use client";

import { SidebarMenuItem, SidebarMenuButton, SidebarMenuAction } from "@/components/ui/sidebar";
import { FileCode, Trash2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type Snippet = {
  id: string;
  name: string;
  code: string;
  language: string;
};

interface SnippetItemProps {
  snippet: Snippet;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export function SnippetItem({ snippet, isActive, onSelect, onDelete }: SnippetItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton onClick={onSelect} isActive={isActive} tooltip={snippet.name}>
        <FileCode />
        <span>{snippet.name}</span>
      </SidebarMenuButton>
      <Tooltip>
        <TooltipTrigger asChild>
          <SidebarMenuAction
            showOnHover
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            aria-label="Delete snippet"
          >
            <Trash2 />
          </SidebarMenuAction>
        </TooltipTrigger>
        <TooltipContent side="right">Delete Snippet</TooltipContent>
      </Tooltip>
    </SidebarMenuItem>
  );
}
