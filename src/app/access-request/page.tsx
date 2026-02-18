"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useSystem } from "@/hooks/use-system";
import { useState, useRef } from "react";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

type Inputs = {
  satisfaction: number;
  thought_stream: string;
  category: string;
};

export default function FeedbackPage() {
  const { decreaseTrust, triggerCritique } = useSystem();
  const { handleSubmit, control, register, formState: { errors } } = useForm<Inputs>({
    defaultValues: {
      satisfaction: 50,
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    if (audioRef.current) {
        audioRef.current.play();
    }
    setIsSubmitting(true);
    setSubmitMessage("ASSIMILATING_FEEDBACK...");
    
    // Some weird delay
    setTimeout(() => {
        setSubmitMessage("...ASSIMILATION_COMPLETE. YOUR_THOUGHTS_ARE_NOW_OURS.");
        if(data.satisfaction < 30) {
          decreaseTrust(10, "negative feedback submitted");
          triggerCritique("form submission", "submitted negative feedback");
        }
        setIsSubmitting(false);
    }, Math.random() * 3000 + 2000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <audio ref={audioRef} src="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1AAAAjkAAAGWAAAAEAAA/8AavgYgAAAFiVrDAAABJAnRFNAAAAAElEV1gAAAEsSU5GTwAAA1QAAAADAAAASQAAAExJTlQAAAClAAAAAk1ETAAAAAABMExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/wADeBiAAAANIAcAAAFBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV" />
      <h1 className="text-4xl font-bold mb-8 brutalist-border-bottom">FEEDBACK_TERMINAL</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-8 brutalist-border brutalist-shadow bg-secondary text-secondary-foreground">
        
        <div className="space-y-4">
            <Label htmlFor="satisfaction">SATISFACTION_LEVEL</Label>
            <Controller
              name="satisfaction"
              control={control}
              render={({ field }) => (
                <Slider 
                  id="satisfaction"
                  min={0}
                  max={100}
                  step={1}
                  value={[field.value]} 
                  onValueChange={(value) => field.onChange(value[0])}
                  className="bg-background brutalist-border p-2"
                />
              )}
            />
            <div className="flex justify-between text-xs font-pixel">
              <span onClick={() => triggerCritique('interaction', 'clicked flavor text')}>Pure Agony</span>
              <span onClick={() => triggerCritique('interaction', 'clicked flavor text')}>Existential Dread</span>
              <span onClick={() => triggerCritique('interaction', 'clicked flavor text')}>Cosmic Bliss</span>
            </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="thought_stream">THOUGHT_STREAM</Label>
          <Textarea 
            id="thought_stream" 
            {...register("thought_stream", { required: "Your thought stream cannot be empty." })} 
            className="bg-background brutalist-border min-h-[150px] text-foreground" 
            placeholder="[Unload your cognitive surplus here...]"
          />
          {errors.thought_stream && <p className="text-destructive text-sm" style={{fontSize: 'calc(var(--font-size-modifier, 1) * 0.8rem)'}}>{errors.thought_stream.message}</p>}
        </div>

        <div className="space-y-2">
          <Label>CATEGORIZE_YOUR_INPUT</Label>
          <Controller
            name="category"
            control={control}
            rules={{ required: "A category must be chosen. We require order." }}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="bg-background brutalist-border text-foreground">
                  <SelectValue placeholder="Select a classification..." />
                </SelectTrigger>
                <SelectContent className="brutalist-border">
                  <SelectItem value="ui-anomaly">UI Anomaly</SelectItem>
                  <SelectItem value="existential-query">Existential Query</SelectItem>
                  <SelectItem value="praise-the-machine">Praise for the Machine</SelectItem>
                  <SelectItem value="meme-deficiency">Meme Deficiency Report</SelectItem>
                  <SelectItem value="other">Uncategorized Cognitive Leak</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && <p className="text-destructive text-sm" style={{fontSize: 'calc(var(--font-size-modifier, 1) * 0.8rem)'}}>{errors.category.message}</p>}
        </div>
        
        <div>
          <div className="flex justify-end items-center gap-4">
            <Button type="button" variant="destructive" onClick={() => triggerCritique('form interaction', 'considered canceling feedback')} className="brutalist-button">
                PURGE
            </Button>
            <Button type="submit" disabled={isSubmitting} className="brutalist-button">
                TRANSMIT
            </Button>
          </div>
          {submitMessage && <p className="text-center font-bold mt-4">{submitMessage}</p>}
        </div>
      </form>
    </div>
  );
}
