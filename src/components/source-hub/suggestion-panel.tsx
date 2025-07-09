"use client";

import { useState } from "react";
import type { SuggestCodeImprovementsOutput } from "@/ai/flows/suggest-code-improvements";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb, CheckCircle, Copy, Check } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";

interface SuggestionPanelProps {
  response: SuggestCodeImprovementsOutput | null;
  isLoading: boolean;
  language: string;
}

export function SuggestionPanel({
  response,
  isLoading,
  language,
}: SuggestionPanelProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    if (!response?.improvedCode) return;

    navigator.clipboard.writeText(response.improvedCode).then(() => {
      setCopied(true);
      toast({
        title: "Copied!",
        description: "The improved code has been copied to your clipboard.",
      });
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    });
  };

  if (isLoading) {
    return (
      <Card className="h-full">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Skeleton className="mb-2 h-5 w-32" />
            <Skeleton className="h-32 w-full" />
          </div>
          <div>
            <Skeleton className="mb-2 h-5 w-40" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!response) {
    return (
      <Card className="flex h-full flex-col items-center justify-center">
        <div className="text-center text-muted-foreground">
          <Lightbulb className="mx-auto h-12 w-12" />
          <p className="mt-4 text-lg font-medium">
            Suggestions will appear here
          </p>
          <p className="mt-1 text-sm">
            Click "Enhance" to get AI-powered feedback on your code.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Lightbulb className="size-5 text-accent" />
          <span>Enhancement Suggestions</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="space-y-6 pr-4">
            <div>
              <h3 className="mb-2 font-semibold text-foreground">
                Improved Code
              </h3>
              <div className="relative rounded-md border bg-card">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 z-10 h-7 w-7 text-white/70 hover:bg-white/10 hover:text-white"
                  onClick={handleCopy}
                  aria-label="Copy improved code"
                >
                  {copied ? (
                    <Check className="size-4" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
                <SyntaxHighlighter
                  language={language}
                  style={tomorrow}
                  customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "transparent",
                    borderRadius: "var(--radius)",
                  }}
                  codeTagProps={{
                    className: "font-code text-sm",
                  }}
                >
                  {response.improvedCode}
                </SyntaxHighlighter>
              </div>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-foreground">
                Suggestions
              </h3>
              <ul className="space-y-3">
                {response.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-green-400" />
                    <span className="text-sm text-muted-foreground">
                      {suggestion}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
