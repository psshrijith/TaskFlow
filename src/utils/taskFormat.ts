export const htmlToText = (html: string) => {
  const spaced = html.replace(/<\/(p|h[1-6]|li)>/g, "$& ");
  const doc = new DOMParser().parseFromString(spaced, "text/html");
  return doc.body.textContent?.trim() ?? "";
};

export const formatDueDate = (dueDate: string) => {
  if (!dueDate) return { label: "No due date", isPast: false };

  const [year, month, day] = dueDate.split("-").map(Number);
  const due = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

    const days = Math.round((due.getTime() - today.getTime()) / 86_400_000);

  if (days === 0) return { label: "Today", isPast: false };
  if (days === 1) return { label: "Tomorrow", isPast: false };

  return {
    label: due.toLocaleDateString("en", {
      month: "short",
      day: "numeric",
      ...(year !== today.getFullYear() && { year: "numeric" }),
    }),
    isPast: days < 0,
  };
};
