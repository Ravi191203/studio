"use client";

import React from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-java";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-go";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Save, Loader2, Code } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CodeEditorProps {
  code: string;
  setCode: (code: string) => void;
  language: string;
  setLanguage: (language: string) => void;
  onEnhance: () => void;
  onSave: () => void;
  isPending: boolean;
}

const supportedLanguages = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "typescript", label: "TypeScript" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
];

export function CodeEditor({
  code,
  setCode,
  language,
  setLanguage,
  onEnhance,
  onSave,
  isPending,
}: CodeEditorProps) {
  const handleHighlight = (code: string) => {
    const prismLanguage = language === "html" ? "markup" : language;
    if (languages[prismLanguage]) {
      return highlight(code, languages[prismLanguage], prismLanguage);
    }
    return highlight(code, languages.clike, "clike");
  };

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Code className="size-5" />
          <CardTitle className="text-lg font-semibold">Code Input</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              {supportedLanguages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={onSave}
            variant="outline"
            size="sm"
            aria-label="Save Snippet"
          >
            <Save className="mr-2" />
            Save
          </Button>
          <Button onClick={onEnhance} disabled={isPending} size="sm">
            {isPending ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Sparkles className="mr-2" />
            )}
            Enhance
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full min-h-[400px]">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={handleHighlight}
            padding={16}
            className="font-code text-sm caret-white"
            style={{
              fontFamily: '"Source Code Pro", "monospace"',
              fontSize: 14,
              outline: 0,
            }}
          />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
