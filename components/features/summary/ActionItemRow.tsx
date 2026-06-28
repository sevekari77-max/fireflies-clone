"use client";
import { useState } from "react";
import { Check, Pencil, Trash2, X, Save, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ActionItem } from "@/types";

interface ActionItemRowProps {
  item: ActionItem;
  onToggleComplete: (id: number, completed: boolean) => void;
  onEdit: (id: number, text: string, assignee: string) => void;
  onDelete: (id: number) => void;
}

export function ActionItemRow({
  item,
  onToggleComplete,
  onEdit,
  onDelete,
}: ActionItemRowProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);
  const [editAssignee, setEditAssignee] = useState(item.assignee || "");

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(item.id, editText.trim(), editAssignee.trim());
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(item.text);
    setEditAssignee(item.assignee || "");
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="p-3 rounded-lg border border-primary/30 bg-muted/30 space-y-2">
        <Input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="text-sm h-8"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") handleCancel();
          }}
        />
        <div className="flex items-center gap-2">
          <User size={12} className="text-muted-foreground flex-shrink-0" />
          <Input
            value={editAssignee}
            onChange={(e) => setEditAssignee(e.target.value)}
            placeholder="Assignee (optional)"
            className="text-sm h-7 flex-1"
          />
          <Button size="sm" className="h-7 px-2" onClick={handleSave}>
            <Save size={12} className="mr-1" />
            Save
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-7 px-2"
            onClick={handleCancel}
          >
            <X size={12} />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-2.5 rounded-lg group hover:bg-muted/40 transition-colors",
        item.completed && "opacity-60"
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggleComplete(item.id, !item.completed)}
        className={cn(
          "mt-0.5 w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors",
          item.completed
            ? "bg-primary border-primary"
            : "border-border hover:border-primary"
        )}
      >
        {item.completed && <Check size={10} className="text-primary-foreground" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-[13px] leading-snug",
            item.completed && "line-through text-muted-foreground"
          )}
        >
          {item.text}
        </p>
        {item.assignee && (
          <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1">
            <User size={10} />
            {item.assignee}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-foreground"
          onClick={() => setEditing(true)}
        >
          <Pencil size={11} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(item.id)}
        >
          <Trash2 size={11} />
        </Button>
      </div>
    </div>
  );
}
