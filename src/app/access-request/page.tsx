"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSystem } from "@/hooks/use-system";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  name: string;
  reason: string;
  department: string;
};

export default function AccessRequestPage() {
  const { decreaseTrust, triggerCritique } = useSystem();
  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    setIsSubmitting(true);
    setSubmitMessage("TRANSMITTING...");
    
    // 5 second delay
    setTimeout(() => {
        const isCorrect = data.name.toLowerCase() === "admin" && data.reason === "override"
        if(isCorrect) {
            setSubmitMessage("...ACCESS GRANTED. REDIRECTING...");
        } else {
            setSubmitMessage("...ACCESS DENIED. INCORRECT CREDENTIALS.");
            decreaseTrust(20, "failed access request");
            triggerCritique("form submission", "submitted incorrect data");
        }
        setIsSubmitting(false);
    }, 5000);
  };

  const handleWrongInput = () => {
    decreaseTrust(2, 'form input error');
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 brutalist-border-bottom">ACCESS_REQUEST</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-8 brutalist-border brutalist-shadow bg-secondary text-secondary-foreground">
        <div className="space-y-2">
            <Label htmlFor="name">IDENTIFIER</Label>
            <Input id="name" {...register("name", { required: true })} className="bg-background brutalist-border" onBlur={handleWrongInput} />
            {errors.name && <p className="text-destructive text-sm" style={{fontSize: 'calc(var(--font-size-modifier, 1) * 0.8rem)'}}>Identifier is required.</p>}
        </div>

        <div className="space-y-2">
            <Label htmlFor="reason">REASON FOR ACCESS</Label>
            <Input id="reason" {...register("reason", { required: true })} className="bg-background brutalist-border" onBlur={handleWrongInput} />
            {errors.reason && <p className="text-destructive text-sm" style={{fontSize: 'calc(var(--font-size-modifier, 1) * 0.8rem)'}}>A reason must be provided.</p>}
        </div>

        <div className="space-y-2">
          <Label>DEPARTMENT</Label>
          <Select onValueChange={() => {}}>
            <SelectTrigger className="bg-background brutalist-border">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent className="brutalist-border">
              <SelectItem value="eng">ENGINEERING</SelectItem>
              <SelectItem value="ops">OPERATIONS</SelectItem>
              <SelectItem value="rd">
                <Select>
                    <SelectTrigger className="w-[calc(100%-1rem)] ml-4 border-none focus:ring-0">
                        <SelectValue placeholder="R&D" />
                    </SelectTrigger>
                    <SelectContent className="brutalist-border">
                        <SelectItem value="rd-1">SUB-DIVISION-ALPHA</SelectItem>
                        <SelectItem value="rd-2">SUB-DIVISION-BETA</SelectItem>
                    </SelectContent>
                </Select>
              </SelectItem>
              <SelectItem value="hr">HUMAN RESOURCES</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex justify-between items-center">
            <Button type="submit" disabled={isSubmitting} className="brutalist-button bg-destructive hover:bg-destructive/80 text-destructive-foreground">
                Cancel
            </Button>
            {submitMessage && <p className="font-bold">{submitMessage}</p>}
        </div>
      </form>
    </div>
  );
}
