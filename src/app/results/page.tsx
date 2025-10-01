"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import type { QuizResult } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/quiz/logo";
import { ResultsDetails } from "@/components/quiz/results-details";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, LayoutDashboard, RotateCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Certificate } from "@/components/quiz/certificate";

function LoadingResults() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-8 w-1/3" />
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedResult = sessionStorage.getItem("quizResult");
      if (savedResult) {
        setResult(JSON.parse(savedResult));
      }
    } catch (error) {
      console.error("Failed to parse quiz result from session storage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const downloadCertificate = async () => {
    if (!certificateRef.current || !result) return;
    const html2canvas = (await import('html2canvas')).default;
    const canvas = await html2canvas(certificateRef.current, { scale: 2 });
    const dataUrl = canvas.toDataURL('image/png');
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataUrl);
    downloadAnchorNode.setAttribute(
      "download",
      `QuizMaster_Certificate_${result.studentName.replace(/\s+/g, '_')}.png`
    );
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleRetry = () => {
      if(result) {
          router.push(`/quiz?name=${encodeURIComponent(result.studentName)}`);
      } else {
          router.push('/');
      }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm border-b p-4 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Logo />
        </div>
      </header>

      <main className="flex-grow p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <LoadingResults />
          ) : result ? (
            <div className="space-y-8">
              <header className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Quiz Results</h2>
                <p className="text-muted-foreground">
                  Here is the summary for {result.studentName}.
                </p>
              </header>

              <div className="hidden">
                <div ref={certificateRef}>
                    <Certificate result={result} />
                </div>
              </div>
              
              <ResultsDetails result={result} />

              <div className="flex flex-wrap gap-4 items-center justify-center">
                <Button onClick={handleRetry}><RotateCw /> Try Again</Button>
                <Button onClick={downloadCertificate} variant="outline"><Download /> Download Certificate</Button>
                <Button onClick={() => router.push('/dashboard')} variant="secondary"><LayoutDashboard /> Teacher Dashboard</Button>
              </div>
            </div>
          ) : (
            <Card className="text-center">
                <CardHeader>
                    <CardTitle>No Results Found</CardTitle>
                    <CardDescription>We couldn't find your quiz results. You may have landed here by mistake.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => router.push('/')}><RotateCw /> Start a New Quiz</Button>
                </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
