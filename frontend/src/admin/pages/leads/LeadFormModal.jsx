import { useEffect, useState } from "react";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { Form, FormSection, FormGrid, FormFooter } from "../../components/ui/Form";
import CheckboxMultiSelect from "../../components/ui/CheckboxMultiSelect";
import { Input, Textarea, Select } from "../../components/ui/Input";
import { LEAD_STAGES, LEAD_SOURCES, LEAD_REQUIREMENTS } from "../../utils/constants";

export const emptyLead = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  leadSource: "Other",
  status: "New",
  estimatedProjectValue: 0,
  requirements: [],
  notes: "",
  nextFollowUpDate: "",
  reminderNotes: "",
};

const STEPS = [
  { id: 1, label: "Contact details" },
  { id: 2, label: "Lead details & requirements" },
];

function StepIndicator({ step }) {
  return (
    <div className="mb-gutter-md flex items-center gap-gutter-sm">
      {STEPS.map((s, i) => {
        const active = step === s.id;
        const done = step > s.id;
        return (
          <div key={s.id} className="flex min-w-0 flex-1 items-center gap-gutter-sm">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-body text-xs font-semibold ${
                  active || done
                    ? "bg-pill-surface text-pill-ink"
                    : "bg-obsidian-elevated text-ink-muted"
                }`}
              >
                {s.id}
              </span>
              <span
                className={`truncate font-body text-body-sm ${
                  active ? "font-semibold text-ink-primary" : "text-ink-muted"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 ? (
              <div className={`h-px flex-1 ${done ? "bg-violet-accent" : "bg-outline-subtle"}`} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export default function LeadFormModal({ open, onClose, form, setForm, onSubmit, editing, submitting }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (open) setStep(1);
  }, [open]);

  const goNext = (e) => {
    e.preventDefault();
    if (!form.fullName?.trim()) return;
    setStep(2);
  };

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={editing ? "Edit Lead" : "Add Lead"}
      description={
        step === 1
          ? "Who is this lead and how can you reach them?"
          : "Track stage, value, and what they need."
      }
      size="lg"
    >
      <StepIndicator step={step} />
      <Form
        onSubmit={(e) => {
          e.preventDefault();
          if (step === 1) {
            goNext(e);
            return;
          }
          onSubmit({
            ...form,
            estimatedProjectValue: Number(form.estimatedProjectValue) || 0,
            requirements: form.requirements || [],
            nextFollowUpDate: form.nextFollowUpDate || undefined,
          });
        }}
      >
        {step === 1 ? (
          <FormSection title="Contact details">
            <FormGrid cols={2}>
              <Input
                label="Full name"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <Input
                label="Company"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <Input
                label="Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </FormGrid>
          </FormSection>
        ) : (
          <>
            <FormSection title="Lead details" description="Track where they came from and their current stage.">
              <FormGrid cols={3}>
                <Select
                  label="Source"
                  value={form.leadSource}
                  onChange={(e) => setForm({ ...form, leadSource: e.target.value })}
                  options={LEAD_SOURCES}
                />
                <Select
                  label="Stage"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  options={LEAD_STAGES}
                />
                <Input
                  label="Estimated value (₹)"
                  type="number"
                  min="0"
                  value={form.estimatedProjectValue}
                  onChange={(e) => setForm({ ...form, estimatedProjectValue: e.target.value })}
                />
              </FormGrid>
            </FormSection>

            <FormSection title="Requirements" description="Select all services they are interested in.">
              <CheckboxMultiSelect
                options={LEAD_REQUIREMENTS}
                value={form.requirements}
                onChange={(requirements) => setForm({ ...form, requirements })}
              />
            </FormSection>

            <FormSection title="Follow-up & notes">
              <FormGrid cols={2}>
                <Input
                  label="Next follow-up"
                  type="date"
                  value={form.nextFollowUpDate}
                  onChange={(e) => setForm({ ...form, nextFollowUpDate: e.target.value })}
                />
              </FormGrid>
              <Textarea
                label="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </FormSection>
          </>
        )}

        <FormFooter>
          {step === 1 ? (
            <>
              <Button type="button" variant="ghost" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit">Continue</Button>
            </>
          ) : (
            <>
              <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="submit" loading={submitting}>
                {editing ? "Save changes" : "Add lead"}
              </Button>
            </>
          )}
        </FormFooter>
      </Form>
    </Modal>
  );
}
