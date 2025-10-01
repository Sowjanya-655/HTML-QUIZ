"use client";

import { useEffect, useState, useCallback, useRef } from 'react';
import { useToast } from "@/hooks/use-toast";
import { detectTabSwitching } from '@/ai/flows/detect-tab-switching';
import { AlertTriangle } from 'lucide-react';

export function useAntiCheat(onSubmit: () => void, threshold = 3) {
  const { toast } = useToast();
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const isSubmitting = useRef(false);

  const handleVisibilityChange = useCallback(async () => {
    if (document.visibilityState === 'hidden' && !isSubmitting.current) {
      const newCount = tabSwitchCount + 1;
      setTabSwitchCount(newCount);

      const response = await detectTabSwitching({
        tabSwitchCount: newCount,
        threshold,
      });

      if (response.shouldAutoSubmit) {
        if (isSubmitting.current) return;
        isSubmitting.current = true;
        toast({
          variant: "destructive",
          title: "Auto-Submission Initiated",
          description: response.message,
        });
        onSubmit();
      } else {
         toast({
          variant: "destructive",
          title: (
            <div className="flex items-center gap-2">
              <AlertTriangle /> Warning ({newCount}/{threshold})
            </div>
          ),
          description: `You have switched tabs. Exceeding ${threshold} warnings will result in auto-submission.`,
        });
      }
    }
  }, [tabSwitchCount, threshold, onSubmit, toast]);

  useEffect(() => {
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [handleVisibilityChange]);

  const enterFullscreen = () => {
    const element = document.documentElement;
    if (element.requestFullscreen) {
      element.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    }
  };

  return { enterFullscreen };
}
