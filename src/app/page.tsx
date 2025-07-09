"use client";

import React, { useState, useTransition, useEffect } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarTrigger,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { useToast } from "@/hooks/use-toast";
import {
  suggestCodeImprovements,
  type SuggestCodeImprovementsOutput,
} from "@/ai/flows/suggest-code-improvements";
import { CodeEditor } from "@/components/source-hub/code-editor";
import { SuggestionPanel } from "@/components/source-hub/suggestion-panel";
import { AppHeader } from "@/components/source-hub/header";
import { SnippetItem } from "@/components/source-hub/snippet-item";
import { Bookmark } from "lucide-react";
import { SaveSnippetDialog } from "@/components/source-hub/save-snippet-dialog";

type Snippet = {
  id: string;
  name: string;
  code: string;
  language: string;
};

const placeholderCode = `// Welcome to Source Hub!
// Paste your code here, select a language, and click "Enhance".

function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

console.log(fibonacci(10));`;

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [code, setCode] = useState(placeholderCode);
  const [language, setLanguage] = useState("javascript");
  const [aiResponse, setAiResponse] =
    useState<SuggestCodeImprovementsOutput | null>(null);
  const [savedSnippets, setSavedSnippets] = useState<Snippet[]>([]);
  const [activeSnippetId, setActiveSnippetId] = useState<string | null>(null);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);

  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleEnhance = () => {
    if (!code.trim()) {
      toast({
        title: "Empty Code",
        description: "Please enter some code to enhance.",
        variant: "destructive",
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await suggestCodeImprovements({
          codeSnippet: code,
          programmingLanguage: language,
        });
        setAiResponse(result);
      } catch (error) {
        console.error("Error enhancing code:", error);
        toast({
          title: "Enhancement Failed",
          description:
            "An error occurred while enhancing the code. Please try again.",
          variant: "destructive",
        });
        setAiResponse(null);
      }
    });
  };

  const handleSaveRequest = () => {
    if (!code.trim()) {
      toast({
        title: "Empty Snippet",
        description: "Cannot save an empty code snippet.",
        variant: "destructive",
      });
      return;
    }
    setIsSaveDialogOpen(true);
  };

  const handleSaveSnippet = (snippetName: string) => {
    const newSnippet: Snippet = {
      id: `snippet-${Date.now()}`,
      name: snippetName,
      code,
      language,
    };
    setSavedSnippets((prev) => [...prev, newSnippet]);
    setActiveSnippetId(newSnippet.id);
    toast({
      title: "Snippet Saved!",
      description: `"${snippetName}" has been added to your library.`,
    });
  };

  const loadSnippet = (snippet: Snippet) => {
    setCode(snippet.code);
    setLanguage(snippet.language);
    setActiveSnippetId(snippet.id);
    setAiResponse(null);
  };
  
  const deleteSnippet = (snippetId: string) => {
    setSavedSnippets(prev => prev.filter(s => s.id !== snippetId));
    if (activeSnippetId === snippetId) {
      setActiveSnippetId(null);
      setCode(placeholderCode);
      setLanguage('javascript');
    }
    toast({
        title: "Snippet Deleted",
    });
  }

  if (!isMounted) {
    return null;
  }

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon" className="border-r">
        <SidebarHeader />
        <SidebarContent>
          <SidebarMenu>
            <SidebarGroup>
              <SidebarGroupLabel className="flex items-center gap-2">
                <Bookmark className="size-4" />
                <span>My Snippets</span>
              </SidebarGroupLabel>
              {savedSnippets.length > 0 ? (
                savedSnippets.map((snippet) => (
                  <SnippetItem
                    key={snippet.id}
                    snippet={snippet}
                    isActive={activeSnippetId === snippet.id}
                    onSelect={() => loadSnippet(snippet)}
                    onDelete={() => deleteSnippet(snippet.id)}
                  />
                ))
              ) : (
                <div className="p-2 text-sm text-muted-foreground group-data-[collapsible=icon]:hidden">
                  No saved snippets yet.
                </div>
              )}
            </SidebarGroup>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-svh flex-col">
          <AppHeader />
          <main className="flex flex-1 flex-col gap-4 overflow-hidden p-4 md:gap-8 md:p-6">
            <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 xl:grid-cols-5">
              <div className="flex flex-col xl:col-span-3">
                <CodeEditor
                  code={code}
                  setCode={setCode}
                  language={language}
                  setLanguage={setLanguage}
                  onEnhance={handleEnhance}
                  onSave={handleSaveRequest}
                  isPending={isPending}
                />
              </div>
              <div className="flex flex-col xl:col-span-2">
                <SuggestionPanel
                  response={aiResponse}
                  isLoading={isPending}
                  language={language}
                />
              </div>
            </div>
          </main>
        </div>
        <SaveSnippetDialog
          isOpen={isSaveDialogOpen}
          onOpenChange={setIsSaveDialogOpen}
          onSave={handleSaveSnippet}
        />
      </SidebarInset>
    </SidebarProvider>
  );
}
