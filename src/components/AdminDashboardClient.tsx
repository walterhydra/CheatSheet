"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import {
  ExternalLink,
  LogOut,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useToast } from "@/components/ToastProvider";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

export interface AdminSubjectRow {
  id: string;
  shortCode: string;
  name: string;
  description: string;
  practicalCount: number;
  updatedAt: string;
}

export interface AdminPracticalRow {
  id: string;
  subjectId: string;
  subjectShortCode: string;
  subjectName: string;
  number: number;
  title: string;
  language: string;
  code: string;
  updatedAt: string;
}

interface AdminDashboardClientProps {
  username: string;
  initialSubjects: AdminSubjectRow[];
  initialPracticals: AdminPracticalRow[];
}

type ActiveTab = "subjects" | "practicals";

type DeleteTarget =
  | { type: "subject"; item: AdminSubjectRow }
  | { type: "practical"; item: AdminPracticalRow }
  | null;

export function AdminDashboardClient({
  username,
  initialSubjects,
  initialPracticals,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [subjects, setSubjects] = useState<AdminSubjectRow[]>(initialSubjects);
  const [practicals, setPracticals] = useState<AdminPracticalRow[]>(initialPracticals);
  const [activeTab, setActiveTab] = useState<ActiveTab>("subjects");
  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilterId, setSubjectFilterId] = useState<string>("all");

  // Subject form modal state
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<AdminSubjectRow | null>(null);
  const [subShortCode, setSubShortCode] = useState("");
  const [subName, setSubName] = useState("");
  const [subDescription, setSubDescription] = useState("");
  const [subjectError, setSubjectError] = useState<string | null>(null);
  const [subjectSaving, setSubjectSaving] = useState(false);

  // Practical form modal state
  const [practicalModalOpen, setPracticalModalOpen] = useState(false);
  const [editingPractical, setEditingPractical] = useState<AdminPracticalRow | null>(null);
  const [pracSubjectId, setPracSubjectId] = useState("");
  const [pracNumber, setPracNumber] = useState("1");
  const [pracTitle, setPracTitle] = useState("");
  const [pracLanguage, setPracLanguage] = useState("Python");
  const [pracCode, setPracCode] = useState("");
  const [practicalError, setPracticalError] = useState<string | null>(null);
  const [practicalSaving, setPracticalSaving] = useState(false);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [deleting, setDeleting] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return subjects;
    return subjects.filter(
      (s) =>
        s.shortCode.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [subjects, searchQuery]);

  const filteredPracticals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return practicals.filter((p) => {
      if (subjectFilterId !== "all" && p.subjectId !== subjectFilterId) {
        return false;
      }
      if (!q) return true;
      return (
        p.subjectShortCode.toLowerCase().includes(q) ||
        p.subjectName.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        `practical ${p.number}`.includes(q) ||
        String(p.number).padStart(2, "0").includes(q)
      );
    });
  }, [practicals, searchQuery, subjectFilterId]);

  const languageOptions = useMemo(() => {
    const known = SUPPORTED_LANGUAGES.map((l) => l.label);
    if (pracLanguage && !known.includes(pracLanguage)) {
      return [pracLanguage, ...known];
    }
    return known;
  }, [pracLanguage]);

  function openAddSubject() {
    setEditingSubject(null);
    setSubShortCode("");
    setSubName("");
    setSubDescription("");
    setSubjectError(null);
    setSubjectModalOpen(true);
  }

  function openEditSubject(subject: AdminSubjectRow) {
    setEditingSubject(subject);
    setSubShortCode(subject.shortCode);
    setSubName(subject.name);
    setSubDescription(subject.description);
    setSubjectError(null);
    setSubjectModalOpen(true);
  }

  function openAddPractical(defaultSubjectId?: string) {
    const chosenSubjectId =
      defaultSubjectId ||
      (subjectFilterId !== "all" ? subjectFilterId : subjects[0]?.id || "");
    const existingForSubject = practicals.filter((p) => p.subjectId === chosenSubjectId);
    const nextNumber =
      existingForSubject.length > 0
        ? Math.max(...existingForSubject.map((p) => p.number)) + 1
        : 1;

    setEditingPractical(null);
    setPracSubjectId(chosenSubjectId);
    setPracNumber(String(nextNumber));
    setPracTitle("");
    setPracLanguage("Python");
    setPracCode("");
    setPracticalError(null);
    setPracticalModalOpen(true);
  }

  function openEditPractical(practical: AdminPracticalRow) {
    setEditingPractical(practical);
    setPracSubjectId(practical.subjectId);
    setPracNumber(String(practical.number));
    setPracTitle(practical.title);
    setPracLanguage(practical.language);
    setPracCode(practical.code);
    setPracticalError(null);
    setPracticalModalOpen(true);
  }

  async function refreshFromServer() {
    const [subRes, pracRes] = await Promise.all([
      fetch("/api/admin/subjects"),
      fetch("/api/admin/practicals"),
    ]);

    if (subRes.status === 401 || pracRes.status === 401) {
      router.push("/admin/login");
      return;
    }

    if (subRes.ok) {
      const subData = await subRes.json();
      setSubjects(subData.subjects);
    }
    if (pracRes.ok) {
      const pracData = await pracRes.json();
      setPracticals(pracData.practicals);
    }
    router.refresh();
  }

  async function handleSaveSubject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubjectError(null);
    setSubjectSaving(true);

    try {
      const url = editingSubject
        ? `/api/admin/subjects/${editingSubject.id}`
        : "/api/admin/subjects";
      const method = editingSubject ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shortCode: subShortCode,
          name: subName,
          description: subDescription,
        }),
      });

      const data = await res.json();
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) {
        setSubjectError(data.error || "Failed to save subject.");
        setSubjectSaving(false);
        return;
      }

      setSubjectModalOpen(false);
      setSubjectSaving(false);
      showToast(editingSubject ? "Subject updated." : "Subject created.");
      await refreshFromServer();
    } catch {
      setSubjectError("Network error while saving subject.");
      setSubjectSaving(false);
    }
  }

  async function handleSavePractical(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPracticalError(null);
    setPracticalSaving(true);

    try {
      const url = editingPractical
        ? `/api/admin/practicals/${editingPractical.id}`
        : "/api/admin/practicals";
      const method = editingPractical ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId: pracSubjectId,
          number: Number(pracNumber),
          title: pracTitle,
          language: pracLanguage,
          code: pracCode,
        }),
      });

      const data = await res.json();
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) {
        setPracticalError(data.error || "Failed to save practical.");
        setPracticalSaving(false);
        return;
      }

      setPracticalModalOpen(false);
      setPracticalSaving(false);
      showToast(editingPractical ? "Practical updated." : "Practical created.");
      await refreshFromServer();
    } catch {
      setPracticalError("Network error while saving practical.");
      setPracticalSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      const url =
        deleteTarget.type === "subject"
          ? `/api/admin/subjects/${deleteTarget.item.id}`
          : `/api/admin/practicals/${deleteTarget.item.id}`;

      const res = await fetch(url, { method: "DELETE" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) {
        const data = await res.json();
        showToast(data.error || "Failed to delete item.", "error");
        setDeleting(false);
        return;
      }

      const deletedLabel =
        deleteTarget.type === "subject" ? "Subject deleted." : "Practical deleted.";
      setDeleteTarget(null);
      setDeleting(false);
      showToast(deletedLabel);
      await refreshFromServer();
    } catch {
      showToast("Network error while deleting.", "error");
      setDeleting(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  }

  function handleCodeEditorKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = pracCode.substring(0, start) + "    " + pracCode.substring(end);
      setPracCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  }

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Header */}
      <div className="bg-arch-grid flex flex-col gap-4 rounded-2xl border border-[#E4E1DA] bg-white p-6 shadow-[0_1px_3px_rgba(18,19,22,0.04)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#121316]">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#5A5F69]">
            Signed in as{" "}
            <span className="font-mono font-semibold text-[#121316]">{username}</span>. Manage
            subjects, practical numbers, topics, and code snippets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openAddSubject}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E4E1DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#121316] transition-colors hover:border-[#CFCAC0] hover:bg-[#F7F6F2]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Subject</span>
          </button>

          <button
            type="button"
            disabled={subjects.length === 0}
            onClick={() => openAddPractical()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Practical</span>
          </button>

          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2 text-xs font-semibold text-[#5A5F69] transition-colors hover:text-[#121316]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loggingOut ? "Signing out..." : "Sign Out"}</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E4E1DA] bg-white p-5 shadow-[0_1px_2px_rgba(18,19,22,0.03)]">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#5A5F69] uppercase">
            Total Subjects
          </p>
          <p className="font-display mt-2 text-3xl font-bold text-[#121316]">{subjects.length}</p>
        </div>
        <div className="rounded-2xl border border-[#E4E1DA] bg-white p-5 shadow-[0_1px_2px_rgba(18,19,22,0.03)]">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#5A5F69] uppercase">
            Total Practicals
          </p>
          <p className="font-display mt-2 text-3xl font-bold text-[#121316]">
            {practicals.length}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-xl border border-[#E4E1DA] bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab("subjects")}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "subjects"
                ? "bg-[#121316] text-white"
                : "text-[#5A5F69] hover:text-[#121316]"
            }`}
          >
            Subjects ({subjects.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("practicals")}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "practicals"
                ? "bg-[#121316] text-white"
                : "text-[#5A5F69] hover:text-[#121316]"
            }`}
          >
            Practicals ({practicals.length})
          </button>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {activeTab === "practicals" && (
            <select
              value={subjectFilterId}
              onChange={(e) => setSubjectFilterId(e.target.value)}
              aria-label="Filter practicals by subject"
              className="rounded-xl border border-[#E4E1DA] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
            >
              <option value="all">All Subjects</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.shortCode} — {subject.name}
                </option>
              ))}
            </select>
          )}

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A909B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects or practicals..."
              aria-label="Search subjects or practicals"
              className="w-full rounded-xl border border-[#E4E1DA] bg-white py-2.5 pr-9 pl-10 text-sm text-[#121316] placeholder-[#8A909B] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-1 text-[#8A909B] hover:text-[#121316]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Content */}
      {activeTab === "subjects" ? (
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#E4E1DA] bg-white shadow-[0_1px_3px_rgba(18,19,22,0.04)]">
          {filteredSubjects.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-semibold text-[#121316]">No subjects found.</p>
              <p className="mt-1 text-sm text-[#5A5F69]">
                Add a new subject or clear your search filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E4E1DA] bg-[#F7F6F2] font-mono text-[11px] font-semibold tracking-wider text-[#5A5F69] uppercase">
                    <th className="px-5 py-3.5">Code</th>
                    <th className="px-5 py-3.5">Subject Name</th>
                    <th className="px-5 py-3.5">Description</th>
                    <th className="px-5 py-3.5">Practicals</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E1DA] text-sm">
                  {filteredSubjects.map((subject) => (
                    <tr key={subject.id} className="transition-colors hover:bg-[#F7F6F2]/60">
                      <td className="px-5 py-4 align-top">
                        <span className="inline-flex rounded-md border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#1D4ED8]">
                          {subject.shortCode}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top font-semibold text-[#121316]">
                        {subject.name}
                      </td>
                      <td className="max-w-md px-5 py-4 align-top text-[#5A5F69]">
                        <p className="line-clamp-2">{subject.description}</p>
                      </td>
                      <td className="px-5 py-4 align-top font-mono whitespace-nowrap text-[#5A5F69]">
                        {subject.practicalCount}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/subjects/${encodeURIComponent(subject.shortCode)}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E4E1DA] bg-white px-2.5 py-1.5 text-xs font-medium text-[#5A5F69] transition-colors hover:border-[#CFCAC0] hover:text-[#121316]"
                            title="View public subject page"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditSubject(subject)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E4E1DA] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#121316] transition-colors hover:bg-[#F7F6F2]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ type: "subject", item: subject })}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#E4E1DA] bg-white shadow-[0_1px_3px_rgba(18,19,22,0.04)]">
          {filteredPracticals.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-semibold text-[#121316]">No practicals found.</p>
              <p className="mt-1 text-sm text-[#5A5F69]">
                Add a practical or adjust your subject/search filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E4E1DA] bg-[#F7F6F2] font-mono text-[11px] font-semibold tracking-wider text-[#5A5F69] uppercase">
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5">No.</th>
                    <th className="px-5 py-3.5">Title / Topic</th>
                    <th className="px-5 py-3.5">Language</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E1DA] text-sm">
                  {filteredPracticals.map((practical) => (
                    <tr key={practical.id} className="transition-colors hover:bg-[#F7F6F2]/60">
                      <td className="px-5 py-4 align-top">
                        <span className="inline-flex rounded-md border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#1D4ED8]">
                          {practical.subjectShortCode}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top font-mono text-xs font-bold text-[#121316]">
                        {String(practical.number).padStart(2, "0")}
                      </td>
                      <td className="max-w-md px-5 py-4 align-top font-medium text-[#121316]">
                        {practical.title}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <span className="inline-flex rounded-md border border-[#E4E1DA] bg-[#F7F6F2] px-2 py-0.5 font-mono text-xs font-medium text-[#5A5F69]">
                          {practical.language}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditPractical(practical)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E4E1DA] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#121316] transition-colors hover:bg-[#F7F6F2]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ type: "practical", item: practical })}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Subject Modal */}
      {subjectModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121316]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subject-modal-title"
        >
          <div className="animate-panel-reveal w-full max-w-lg rounded-2xl border border-[#E4E1DA] bg-white p-6 shadow-[0_20px_50px_rgba(18,19,22,0.18)]">
            <div className="flex items-center justify-between border-b border-[#E4E1DA] pb-3.5">
              <h2
                id="subject-modal-title"
                className="font-display text-lg font-bold text-[#121316]"
              >
                {editingSubject ? "Edit Subject" : "Add Subject"}
              </h2>
              <button
                type="button"
                onClick={() => setSubjectModalOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#5A5F69] hover:bg-[#F7F6F2] hover:text-[#121316]"
                aria-label="Close subject modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSubject} className="mt-4 space-y-4">
              {subjectError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {subjectError}
                </div>
              )}

              <div>
                <label htmlFor="subject-name" className="block text-xs font-semibold text-[#121316]">
                  Subject Name
                </label>
                <input
                  id="subject-name"
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="e.g., Data Science and Machine Learning"
                  className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="subject-code" className="block text-xs font-semibold text-[#121316]">
                  Subject Short Code
                </label>
                <input
                  id="subject-code"
                  type="text"
                  required
                  value={subShortCode}
                  onChange={(e) => setSubShortCode(e.target.value.toUpperCase())}
                  placeholder="e.g., DSML"
                  className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 font-mono text-sm text-[#121316] uppercase focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="subject-desc" className="block text-xs font-semibold text-[#121316]">
                  Description
                </label>
                <textarea
                  id="subject-desc"
                  required
                  rows={3}
                  value={subDescription}
                  onChange={(e) => setSubDescription(e.target.value)}
                  placeholder="Brief academic overview of the subject and practicals..."
                  className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={subjectSaving}
                  onClick={() => setSubjectModalOpen(false)}
                  className="cursor-pointer rounded-lg border border-[#E4E1DA] bg-white px-4 py-2 text-xs font-semibold text-[#121316] hover:bg-[#F7F6F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={subjectSaving}
                  className="cursor-pointer rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  {subjectSaving
                    ? "Saving..."
                    : editingSubject
                      ? "Save Changes"
                      : "Create Subject"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Practical Modal */}
      {practicalModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121316]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="practical-modal-title"
        >
          <div className="animate-panel-reveal max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4E1DA] bg-white p-6 shadow-[0_20px_50px_rgba(18,19,22,0.18)]">
            <div className="flex items-center justify-between border-b border-[#E4E1DA] pb-3.5">
              <h2
                id="practical-modal-title"
                className="font-display text-lg font-bold text-[#121316]"
              >
                {editingPractical ? "Edit Practical" : "Add Practical"}
              </h2>
              <button
                type="button"
                onClick={() => setPracticalModalOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#5A5F69] hover:bg-[#F7F6F2] hover:text-[#121316]"
                aria-label="Close practical modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSavePractical} className="mt-4 space-y-4">
              {practicalError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {practicalError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="practical-subject"
                    className="block text-xs font-semibold text-[#121316]"
                  >
                    Select Subject
                  </label>
                  <select
                    id="practical-subject"
                    required
                    value={pracSubjectId}
                    onChange={(e) => setPracSubjectId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  >
                    {subjects.map((subject) => (
                      <option key={subject.id} value={subject.id}>
                        {subject.shortCode} — {subject.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="practical-number"
                    className="block text-xs font-semibold text-[#121316]"
                  >
                    Practical Number
                  </label>
                  <input
                    id="practical-number"
                    type="number"
                    min={1}
                    max={999}
                    required
                    value={pracNumber}
                    onChange={(e) => setPracNumber(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 font-mono text-sm text-[#121316] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="practical-title"
                    className="block text-xs font-semibold text-[#121316]"
                  >
                    Practical Title or Topic
                  </label>
                  <input
                    id="practical-title"
                    type="text"
                    required
                    value={pracTitle}
                    onChange={(e) => setPracTitle(e.target.value)}
                    placeholder="e.g., Feature Extraction using PCA and LDA"
                    className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="practical-language"
                    className="block text-xs font-semibold text-[#121316]"
                  >
                    Programming Language
                  </label>
                  <select
                    id="practical-language"
                    required
                    value={pracLanguage}
                    onChange={(e) => setPracLanguage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  >
                    {languageOptions.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="practical-code"
                    className="block text-xs font-semibold text-[#121316]"
                  >
                    Complete Programming Code
                  </label>
                  <span className="font-mono text-[11px] text-[#5A5F69]">
                    Tab = 4 spaces · Indentation preserved
                  </span>
                </div>
                <textarea
                  id="practical-code"
                  required
                  rows={14}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  value={pracCode}
                  onChange={(e) => setPracCode(e.target.value)}
                  onKeyDown={handleCodeEditorKeyDown}
                  placeholder="Paste or write complete formatted practical code here..."
                  className="mt-1.5 w-full overflow-x-auto rounded-xl border border-[#262C36] bg-[#0E1117] p-4 font-mono text-[13px] leading-6 whitespace-pre text-[#E6EDF3] placeholder-[#6E7681] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/25 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={practicalSaving}
                  onClick={() => setPracticalModalOpen(false)}
                  className="cursor-pointer rounded-lg border border-[#E4E1DA] bg-white px-4 py-2 text-xs font-semibold text-[#121316] hover:bg-[#F7F6F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={practicalSaving}
                  className="cursor-pointer rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  {practicalSaving
                    ? "Saving..."
                    : editingPractical
                      ? "Save Changes"
                      : "Create Practical"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={
          deleteTarget?.type === "subject"
            ? `Delete subject "${deleteTarget.item.shortCode}"?`
            : deleteTarget?.type === "practical"
              ? `Delete Practical ${deleteTarget.item.number}?`
              : "Confirm deletion"
        }
        description={
          deleteTarget?.type === "subject"
            ? `This will permanently delete "${deleteTarget.item.name}" and all ${deleteTarget.item.practicalCount} practical(s) inside it. This action cannot be undone.`
            : deleteTarget?.type === "practical"
              ? `This will permanently delete Practical ${deleteTarget.item.number} (${deleteTarget.item.title}) from ${deleteTarget.item.subjectShortCode}.`
              : ""
        }
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setDeleteTarget(null);
        }}
      />
    </div>
  );
}
