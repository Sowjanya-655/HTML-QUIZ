"use client";

import { useEffect, useState } from "react";
import type { QuizResult } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/quiz/logo";
import { ResultsDetails } from "@/components/quiz/results-details";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { Eye, Trash2, Home } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const storedResults = localStorage.getItem("quizmaster_results");
    if (storedResults) {
      const parsedResults = JSON.parse(storedResults) as QuizResult[];
      // Sort by most recent first
      parsedResults.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setResults(parsedResults);
    }
  }, []);

  const clearResults = () => {
    localStorage.removeItem("quizmaster_results");
    setResults([]);
  };

  return (
    <div className="flex flex-col min-h-screen">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm border-b p-4 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Logo />
            <Button asChild variant="ghost"><Link href="/"><Home /> Home</Link></Button>
        </div>
      </header>
       <main className="flex-grow p-4 sm:p-8">
        <div className="max-w-6xl mx-auto">
            <header className="flex flex-wrap gap-4 justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h2>
                    <p className="text-muted-foreground">
                        Overview of all student quiz submissions.
                    </p>
                </div>
                {results.length > 0 && (
                    <Button onClick={clearResults} variant="destructive">
                        <Trash2 className="mr-2" /> Clear All Results
                    </Button>
                )}
            </header>

            <Card>
                <CardContent className="p-0">
                    {results.length > 0 ? (
                        <Table>
                            <TableHeader>
                            <TableRow>
                                <TableHead>Student Name</TableHead>
                                <TableHead className="text-center">Score</TableHead>
                                <TableHead className="text-center">Percentage</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                            </TableHeader>
                            <TableBody>
                            {results.map((result) => (
                                <TableRow key={result.id}>
                                <TableCell className="font-medium">{result.studentName}</TableCell>
                                <TableCell className="text-center">{result.score}/{result.totalQuestions}</TableCell>
                                <TableCell className="text-center font-semibold text-primary">
                                    {Math.round((result.score / result.totalQuestions) * 100)}%
                                </TableCell>
                                <TableCell>
                                    {format(new Date(result.date), "PPP p")}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="ghost" size="icon" onClick={() => setSelectedResult(result)}>
                                            <Eye className="h-4 w-4" />
                                            <span className="sr-only">View Details</span>
                                        </Button>
                                    </DialogTrigger>
                                    </Dialog>
                                </TableCell>
                                </TableRow>
                            ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <div className="p-8 text-center">
                            <h3 className="text-lg font-semibold">No submissions yet</h3>
                            <p className="text-muted-foreground">As students complete quizzes, their results will appear here.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
      <DialogContent className="max-w-4xl w-full">
        {selectedResult && (
            <>
                <DialogHeader>
                <DialogTitle>Results for {selectedResult.studentName}</DialogTitle>
                </DialogHeader>
                <ScrollArea className="max-h-[70vh] pr-6">
                    <ResultsDetails result={selectedResult} />
                </ScrollArea>
            </>
        )}
      </DialogContent>
    </div>
  );
}
