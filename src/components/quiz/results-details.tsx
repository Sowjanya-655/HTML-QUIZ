"use client";

import type { QuizResult } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

export function ResultsDetails({ result }: { result: QuizResult }) {
  const incorrectAnswers = result.answers.filter((ans) => !ans.isCorrect);

  const percentage = Math.round((result.score / result.totalQuestions) * 100);

  let feedback = {
    title: "",
    description: "",
  };

  if (percentage >= 80) {
    feedback = { title: "Excellent!", description: "You have a strong grasp of the material." };
  } else if (percentage >= 60) {
    feedback = { title: "Good Job!", description: "A solid performance. Review the incorrect answers to improve." };
  } else {
    feedback = { title: "Keep Practicing", description: "There's room for improvement. Focus on the explanations below." };
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-center">{feedback.title}</CardTitle>
          <CardDescription className="text-center">{feedback.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x">
            <div className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Your Score</p>
              <p className="text-3xl font-bold text-primary">{result.score}/{result.totalQuestions}</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Percentage</p>
              <p className="text-3xl font-bold text-primary">{percentage}%</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Correct Answers</p>
              <p className="text-3xl font-bold text-green-600">{result.score}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {incorrectAnswers.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Review Your Mistakes</h3>
          <Accordion type="single" collapsible className="w-full">
            {incorrectAnswers.map((userAnswer, index) => {
              const question = result.questions.find((q) => q.id === userAnswer.questionId);
              if (!question) return null;

              return (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                      <span>{question.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4">
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-destructive rounded-r-lg">
                      <p className="font-semibold">Your Answer:</p>
                      <p>{userAnswer.answer}</p>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-600 rounded-r-lg">
                      <p className="font-semibold">Correct Answer:</p>
                      <p>{question.correctAnswer}</p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-accent rounded-r-lg">
                      <p className="font-semibold">Explanation:</p>
                      <p>{question.explanation}</p>
                    </div>
                     <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>Time taken: {userAnswer.timeTaken.toFixed(1)} seconds</span>
                     </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      )}

      {incorrectAnswers.length === 0 && (
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-600 text-center">
          <CardContent className="p-6 flex flex-col items-center gap-4">
             <CheckCircle2 className="h-12 w-12 text-green-600"/>
            <p className="text-lg font-semibold">Congratulations! You answered all questions correctly!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
