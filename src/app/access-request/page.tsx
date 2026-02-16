"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from "@/components/ui/select";
import { useSystem } from "@/hooks/use-system";
import { useState } from "react";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

type Inputs = {
  name: string;
  reason: string;
  department: string;
};

export default function AccessRequestPage() {
  const { decreaseTrust, triggerCritique } = useSystem();
  const { register, handleSubmit, control, formState: { errors } } = useForm<Inputs>();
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
          <Controller
            name="department"
            control={control}
            rules={{ required: "A department must be selected." }}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="bg-background brutalist-border">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent className="brutalist-border">
                  <SelectItem value="eng">ENGINEERING</SelectItem>
                  <SelectItem value="ops">OPERATIONS</SelectItem>
                  <SelectGroup>
                    <SelectLabel>R&D</SelectLabel>
                    <SelectItem value="rd-alpha">SUB-DIVISION-ALPHA</SelectItem>
                    <SelectItem value="rd-beta">SUB-DIVISION-BETA</SelectItem>
                  </SelectGroup>
                  <SelectItem value="hr">HUMAN RESOURCES</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.department && <p className="text-destructive text-sm" style={{fontSize: 'calc(var(--font-size-modifier, 1) * 0.8rem)'}}>{errors.department.message}</p>}
        </div>
        
        <div>
          <div className="flex justify-end items-center gap-4">
            <Button type="button" variant="destructive" onClick={() => triggerCritique('form interaction', 'clicked cancel')} className="brutalist-button">
                CANCEL
            </Button>
            <Button type="submit" disabled={isSubmitting} className="brutalist-button">
                SUBMIT
            </Button>
          </div>
          {submitMessage && <p className="text-center font-bold mt-4">{submitMessage}</p>}
        </div>
      </form>
    </div>
  );
}
