"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Check, CircleAlert, LoaderCircle, Send } from "lucide-react";
import { sendMessage, type SendResult } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SendButton = () => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="h-12 w-full rounded-xl shadow-sm shadow-primary/10">
      {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
      {pending ? "Sending…" : "Send email"}
    </Button>
  );
};

export const SendMessage = ({ templateId }: { templateId: string }) => {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<SendResult | null>(null);

  const submit = async (formData: FormData) => {
    setResult(null);
    const response = await sendMessage(formData);
    setResult(response);
    if (response.id) setEmail("");
  };

  return (
    <form action={submit} className="space-y-5 rounded-[22px] border bg-card p-6 shadow-sm shadow-foreground/[0.025]">
      <h2 className="text-lg font-semibold tracking-tight">Send this template</h2>
      <input type="hidden" name="templateId" value={templateId} />
      <div className="space-y-2.5">
        <Label htmlFor="email" className="text-xs font-medium">
          Recipient email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="someone@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          maxLength={254}
          className="h-12 rounded-xl bg-background/60 px-3.5 text-base shadow-none md:text-sm"
        />
      </div>
      <SendButton />
      {result?.error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs leading-5 text-red-700">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{result.error}</p>
        </div>
      )}
      {result?.id && (
        <div role="status" className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-800">
          <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p className="break-words">Email accepted for {result.email}.</p>
        </div>
      )}
    </form>
  );
};
