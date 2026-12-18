import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "./Button";

export default function Pagination({ page, pages, total, onPageChange }) {
  if (pages <= 1 && !total) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-outline-subtle bg-obsidian-card px-gutter-md py-3">
      <p className="font-body text-body-sm text-ink-muted">
        {typeof total === "number" ? (
          <>
            <span className="font-semibold text-ink-primary">{total}</span>
            {" expense"}
            {total === 1 ? "" : "s"}
            {pages > 1 ? (
              <>
                {" · Page "}
                <span className="font-semibold text-ink-primary">{page}</span>
                {" of "}
                <span className="font-semibold text-ink-primary">{pages}</span>
              </>
            ) : null}
          </>
        ) : (
          <>
            Page <span className="font-semibold text-ink-primary">{page}</span> of{" "}
            <span className="font-semibold text-ink-primary">{pages}</span>
          </>
        )}
      </p>
      {pages > 1 ? (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Previous</span>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= pages}
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={16} />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
