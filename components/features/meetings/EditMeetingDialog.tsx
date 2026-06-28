"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateMeeting } from "@/services/api";
import type { Meeting, MeetingDetail } from "@/types";

const schema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  date: z.string().min(1, "Date is required"),
  duration: z.coerce.number().min(0),
  status: z.enum(["completed", "processing", "scheduled"]),
  preview: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface EditMeetingDialogProps {
  meeting: Meeting | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: (meeting: MeetingDetail) => void;
}

export function EditMeetingDialog({
  meeting,
  open,
  onOpenChange,
  onUpdated,
}: EditMeetingDialogProps) {
  const [participants, setParticipants] = useState<string[]>([""]);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", date: "", duration: 60, status: "completed", preview: "" },
  });

  useEffect(() => {
    if (meeting && open) {
      const d = new Date(meeting.date);
      const localDate = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);
      form.reset({
        title: meeting.title,
        date: localDate,
        duration: Math.round(meeting.duration / 60),
        status: meeting.status,
        preview: meeting.preview || "",
      });
      setParticipants(
        meeting.participants.length ? meeting.participants.map((p) => p.name) : [""]
      );
    }
  }, [meeting, open, form]);

  const addParticipant = () => setParticipants((p) => [...p, ""]);
  const removeParticipant = (idx: number) =>
    setParticipants((p) => p.filter((_, i) => i !== idx));
  const updateParticipant = (idx: number, val: string) =>
    setParticipants((p) => p.map((v, i) => (i === idx ? val : v)));

  const onSubmit = async (values: FormValues) => {
    if (!meeting) return;
    setLoading(true);
    try {
      const participantNames = participants.filter((p) => p.trim());
      const updated = await updateMeeting(meeting.id, {
        title: values.title,
        date: new Date(values.date).toISOString(),
        duration: values.duration * 60,
        status: values.status,
        preview: values.preview || undefined,
        participant_names: participantNames,
      });
      onUpdated(updated);
      onOpenChange(false);
      toast.success("Meeting updated successfully");
    } catch {
      toast.error("Failed to update meeting");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Meeting</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date & Time</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration (min)</FormLabel>
                    <FormControl>
                      <Input type="number" min="0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Participants */}
            <div className="space-y-2">
              <FormLabel>Participants</FormLabel>
              {participants.map((p, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder={`Participant ${idx + 1}`}
                    value={p}
                    onChange={(e) => updateParticipant(idx, e.target.value)}
                  />
                  {participants.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 flex-shrink-0 text-muted-foreground"
                      onClick={() => removeParticipant(idx)}
                    >
                      <X size={14} />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addParticipant}
                className="text-xs"
              >
                <Plus size={13} className="mr-1" />
                Add participant
              </Button>
            </div>

            <FormField
              control={form.control}
              name="preview"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preview</FormLabel>
                  <FormControl>
                    <Textarea rows={2} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
