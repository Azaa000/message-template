"use server";

export type MessageTemplate = {
  id: string;
  name: string;
  subject: string;
  text: string;
  html: string;
};

export type SendResult = {
  id?: string;
  email?: string;
  error?: string;
};

export const getTemplates = async (): Promise<MessageTemplate[]> => [];

export const getTemplate = async (templateId: string): Promise<MessageTemplate> => ({
  id: templateId,
  name: "Template",
  subject: "",
  text: "",
  html: "",
});

export const sendMessage: (formData: FormData) => Promise<SendResult> = async () => ({});
