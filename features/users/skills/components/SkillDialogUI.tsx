"use client";

import { X, ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Skill } from "../api/getSkills";
import { SkillFormState } from "./SkillsDialog";

interface SkillDialogUIProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "add" | "update";
  form: SkillFormState;
  loading: boolean;
  disabled: boolean;
  availableSkills: Skill[];
  masteryLevels: { label: string; value: string }[];
  onSkillChange: (name: string) => void;
  onMasteryChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const SkillDialogUI = ({
  open,
  onOpenChange,
  mode,
  form,
  loading,
  disabled,
  availableSkills,
  masteryLevels,
  onSkillChange,
  onMasteryChange,
  onSubmit,
}: SkillDialogUIProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[680px] p-0 shadow-2xl [&>button]:hidden">
        <div className="px-8 pt-7 pb-8">
          <DialogHeader className="mb-8 flex flex-row items-start justify-between space-y-0">
            <DialogTitle className="text-[22px] font-semibold text-foreground">
              {mode === "add" ? "Add skill" : "Update skill"}
            </DialogTitle>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-8 w-8" />
            </button>
          </DialogHeader>

          <form onSubmit={onSubmit} className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <label className="text-[13px] text-muted-foreground">Skill</label>

              <div className="relative">
                <select
                  value={form.name}
                  onChange={(e) => onSkillChange(e.target.value)}
                  disabled={mode === "update" || loading}
                  className="h-[56px] w-full cursor-pointer appearance-none border border-input bg-transparent px-4 pr-12 text-[18px] text-foreground outline-none disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <option
                    value=""
                    disabled
                    className="bg-background text-foreground"
                  >
                    {availableSkills.length === 0
                      ? "No available skills"
                      : "Select skill"}
                  </option>
                  {availableSkills.map((skill) => (
                    <option
                      key={skill.id}
                      value={skill.name}
                      className="bg-background text-foreground"
                    >
                      {skill.name}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[13px] text-muted-foreground">
                Skill mastery
              </label>

              <div className="relative">
                <select
                  value={form.mastery}
                  onChange={(e) => onMasteryChange(e.target.value)}
                  disabled={loading}
                  className="h-[56px] w-full cursor-pointer appearance-none border border-input bg-transparent px-4 pr-12 text-[18px] text-foreground outline-none disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <option
                    value=""
                    disabled
                    className="bg-background text-foreground"
                  >
                    Select mastery
                  </option>
                  {masteryLevels.map((level) => (
                    <option
                      key={level.value}
                      value={level.value}
                      className="bg-background text-foreground"
                    >
                      {level.label}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="pt-3">
              <div className="flex items-center justify-between gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={loading}
                  className="h-[56px] flex-1 rounded-full bg-transparent text-[16px] font-semibold uppercase tracking-[0.04em]"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={disabled}
                  variant="destructive"
                  className="h-[56px] flex-1 rounded-full border-0 text-[16px] font-semibold uppercase tracking-[0.04em]"
                >
                  Confirm
                </Button>
              </div>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
