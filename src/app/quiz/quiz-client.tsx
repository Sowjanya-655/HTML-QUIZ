"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Question, UserAnswer, QuizResult } from "@/lib/types";
import { useAntiCheat } from "@/hooks/use-anti-cheat";
import { Timer } from "@/components/quiz/timer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/quiz/logo";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowRight, Check, X, Shield, Star, Maximize } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const QUIZ_DURATION = 1800; // 30 minutes in seconds

export function QuizClient({ questions }: { questions: Question[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const studentName = searchParams.get("name") || "Student";
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [showWelcome, setShowWelcome] = useState(true);

  const submitQuiz = useCallback(() => {
    if (quizFinished) return;
    setQuizFinished(true);

    const finalAnswers = [...answers];
    if (selectedAnswer !== null) {
      // Record the last answer if one was selected but not submitted
      const timeTaken = (Date.now() - questionStartTime) / 1000;
      const currentQuestion = questions[currentQuestionIndex];
      const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
      finalAnswers.push({
        questionId: currentQuestion.id,
        answer: selectedAnswer,
        isCorrect,
        timeTaken,
      });
    }

    const score = finalAnswers.filter((ans) => ans.isCorrect).length;
    const result: QuizResult = {
      id: new Date().toISOString(),
      studentName,
      score,
      totalQuestions: questions.length,
      answers: finalAnswers,
      questions,
      date: new Date().toISOString(),
    };

    try {
      // For results page
      sessionStorage.setItem("quizResult", JSON.stringify(result));
      // For teacher dashboard
      const allResults = JSON.parse(localStorage.getItem("quizmaster_results") || "[]");
      allResults.push(result);
      localStorage.setItem("quizmaster_results", JSON.stringify(allResults));
    } catch (error) {
      console.error("Could not save results to storage", error);
    }
    
    router.push("/results");
  }, [answers, currentQuestionIndex, questionStartTime, questions, quizFinished, router, selectedAnswer, studentName]);

  const { enterFullscreen } = useAntiCheat(submitQuiz, 3);
  
  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const timeTaken = (Date.now() - questionStartTime) / 1000;
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    setAnswers([
      ...answers,
      {
        questionId: currentQuestion.id,
        answer: selectedAnswer,
        isCorrect,
        timeTaken,
      },
    ]);

    setSelectedAnswer(null);
    setQuestionStartTime(Date.now());

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      submitQuiz();
    }
  };

  useEffect(() => {
    if (!searchParams.get("name")) {
      router.push("/");
    }
  }, [searchParams, router]);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);
  const progress = useMemo(() => ((currentQuestionIndex + 1) / questions.length) * 100, [currentQuestionIndex, questions.length]);


  if (showWelcome) {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-lg text-center shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Instructions</CardTitle>
                    <CardDescription>Read carefully before you begin.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-left">
                     <Alert>
                        <Shield className="h-4 w-4" />
                        <AlertTitle>Anti-Cheating Enabled</AlertTitle>
                        <AlertDescription>
                            This quiz is proctored. Switching tabs will trigger warnings, and exceeding <strong>3 warnings</strong> will automatically submit your quiz.
                        </AlertDescription>
                    </Alert>
                    <p>For the best experience, please enter fullscreen mode.</p>
                </CardContent>
                <CardFooter className="flex-col gap-4">
                    <Button onClick={() => { setShowWelcome(false); enterFullscreen(); }} className="w-full" size="lg">
                        I Understand, Start Quiz
                    </Button>
                    <Button onClick={() => { setShowWelcome(false); }} className="w-full" variant="outline">
                        Start without Fullscreen
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 bg-background/80 backdrop-blur-sm border-b p-4 z-10">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
                <Logo />
                <div className="text-right">
                    <p className="font-semibold">{studentName}</p>
                    <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
                </div>
            </div>
        </header>

        <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
            <div className="w-full max-w-2xl space-y-8">
                <Timer duration={QUIZ_DURATION} onTimeUp={submitQuiz} isPaused={quizFinished} />

                <Card className="shadow-lg transition-all duration-300 animate-in fade-in" key={currentQuestion.id}>
                    <CardHeader>
                        <CardTitle className="text-xl leading-relaxed font-headline">
                        {currentQuestion.question}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup
                            value={selectedAnswer ?? ""}
                            onValueChange={setSelectedAnswer}
                            className="space-y-3"
                            aria-label="Select an answer"
                        >
                            {currentQuestion.options.map((option, index) => (
                                <Label key={index} className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50 has-[:checked]:bg-secondary has-[:checked]:border-primary transition-colors">
                                    <RadioGroupItem value={option} id={`option-${index}`} />
                                    <span>{option}</span>
                                </Label>
                            ))}
                        </RadioGroup>
                    </CardContent>
                    <CardFooter className="flex-col items-stretch">
                         <Button
                            onClick={handleNextQuestion}
                            disabled={selectedAnswer === null || quizFinished}
                            className="w-full"
                            size="lg"
                        >
                            {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
                            <ArrowRight className="ml-2" />
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </main>
    </div>
  );
}
