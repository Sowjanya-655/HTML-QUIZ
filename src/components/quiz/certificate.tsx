import type { QuizResult } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award } from "lucide-react";
import { format } from "date-fns";

export function Certificate({ result }: { result: QuizResult }) {
    const percentage = Math.round((result.score / result.totalQuestions) * 100);

    return (
        <div className="p-8 bg-background">
            <Card className="w-full max-w-2xl mx-auto border-4 border-primary/80 bg-gradient-to-br from-background to-secondary/20 shadow-2xl relative overflow-hidden">
                <CardHeader className="text-center items-center gap-4 pt-10 pb-6">
                    <div className="z-10">
                        <Award className="h-20 w-20 text-yellow-500" strokeWidth={1.5} />
                    </div>
                    <CardTitle className="text-5xl font-bold tracking-wider text-primary">
                        Certificate of Achievement
                    </CardTitle>
                    <CardDescription className="text-lg">
                        This certificate is proudly presented to
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-8 pb-10">
                    <div className="z-10">
                        <p className="text-6xl font-serif text-accent">{result.studentName}</p>
                        <div className="w-1/2 h-px bg-primary/50 mx-auto my-4"></div>
                    </div>
                    <p className="text-lg text-muted-foreground z-10">
                        for successfully completing the HTML Quiz on <br />
                        <span className="font-semibold">{format(new Date(result.date), "MMMM do, yyyy")}</span> with a score of <span className="font-semibold text-primary">{percentage}%</span>.
                    </p>
                    <div className="flex justify-center pt-4 z-10">
                        <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">Provided by</p>
                            <p className="font-bold text-lg text-primary">Kalam Dream Labs</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
