"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileUp,
  MapPin,
  RotateCcw,
} from "lucide-react";
import {
  DISC_PROFILES,
  DISC_QUESTIONS,
  JOB_POSITIONS,
} from "@/data/recruitment";
import {
  recruitmentSchema,
  type RecruitmentFormValues,
} from "@/lib/schemas/recruitment";

type Step = "form" | "disc" | "result";
type DiscType = "D" | "I" | "S" | "C";

const DISC_DURATION_SECONDS = 10 * 60; // 10 phút

export function RecruitmentSection() {
  const [step, setStep] = useState<Step>("form");
  const [submittedData, setSubmittedData] =
    useState<RecruitmentFormValues | null>(null);
  const [timeLeft, setTimeLeft] = useState(DISC_DURATION_SECONDS);
  const [answers, setAnswers] = useState<Record<number, DiscType>>({});
  const [resultType, setResultType] = useState<DiscType | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<RecruitmentFormValues>({
    resolver: zodResolver(recruitmentSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      position: JOB_POSITIONS[0].title,
      portfolioUrl: "",
      cvFile: undefined,
      note: "",
    },
  });

  const selectedJob = useWatch({ control, name: "position" });
  const cvFile = useWatch({ control, name: "cvFile" });

  const handleFinishDisc = useCallback(() => {
    const counts: Record<DiscType, number> = { D: 0, I: 0, S: 0, C: 0 };
    Object.values(answers).forEach((type) => {
      counts[type] += 1;
    });

    const winner = (Object.entries(counts).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] ?? "D") as DiscType;

    setResultType(winner);
    setStep("result");
  }, [answers]);

  // Đồng hồ đếm ngược 10 phút khi ở bước làm bài test DISC
  useEffect(() => {
    if (step !== "disc") return;
    if (timeLeft <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      handleFinishDisc();
      return;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [step, timeLeft, handleFinishDisc]);

  const formattedTime = useMemo(() => {
    const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const secs = String(timeLeft % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }, [timeLeft]);

  const handleApplyClick = (jobTitle: string) => {
    setValue("position", jobTitle, { shouldValidate: true });
    document
      .getElementById("apply-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSubmit = (data: RecruitmentFormValues) => {
    setSubmittedData(data);
    setTimeLeft(DISC_DURATION_SECONDS);
    setAnswers({});
    setResultType(null);
    setStep("disc");
  };

  const handleReset = () => {
    reset();
    setSubmittedData(null);
    setStep("form");
    setTimeLeft(DISC_DURATION_SECONDS);
    setAnswers({});
    setResultType(null);
  };

  return (
    <div className="space-y-3 py-3">
      {/* 1. Hero Recruitment */}
      <section
        className="relative overflow-hidden rounded-[1.25rem] border border-[#ff5845]/20 p-(--gutter) md:rounded-[1.625rem]"
        style={{
          background:
            "radial-gradient(ellipse at 90% 20%, #8e1412 0%, #2a0808 48%, #160707 100%)",
        }}
      >
        <div className="inline-flex w-max items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] tracking-[0.015em] text-[#ebdeda]">
          <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
          <span>05 / Recruitment</span>
        </div>

        <h1 className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] font-normal leading-[0.92] tracking-[-0.07em] text-(--paper)">
          Make great work
          <br />
          <em className="not-italic text-[#ff5147] md:pl-[8%]">with us.</em>
        </h1>

        <p className="mt-5 max-w-136 text-[0.9375rem] leading-normal text-[#d3c3be] md:ml-[8%]">
          Chọn vị trí phù hợp, gửi CV/Portfolio của bạn và hoàn thành bài test
          DISC 10 phút để nhận kết quả ngay lập tức.
        </p>
      </section>

      {/* 2. Danh sách vị trí tuyển dụng */}
      <section className="rounded-[1.25rem] border border-[#ff5845]/20 bg-[#180b0a] p-(--gutter) md:rounded-[1.625rem]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-normal tracking-[-0.055em] text-(--paper)">
            Vị trí đang mở<span className="text-(--red)">.</span>
          </h2>
          <span className="text-xs text-[#c6b7b2]">
            {JOB_POSITIONS.length} vị trí đang tuyển
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {JOB_POSITIONS.map((job) => {
            const isSelected = selectedJob === job.title;
            return (
              <div
                key={job.id}
                className={`flex flex-col justify-between rounded-[1.125rem] border p-5 transition-colors ${
                  isSelected
                    ? "border-[#ff5147] bg-[#2a0c0b]"
                    : "border-white/15 bg-[#120808] hover:border-white/35"
                }`}
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[0.6875rem] text-[#d3c3be]">
                    <span className="rounded-full border border-white/20 px-2.5 py-0.5">
                      {job.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#ff9a91]">
                      <CalendarClock className="h-3.5 w-3.5" />
                      Hạn: {job.deadline}
                    </span>
                  </div>

                  <h3 className="text-xl font-normal tracking-[-0.04em] text-(--paper)">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-[0.8125rem] leading-normal text-[#c6b7b2]">
                    {job.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-[#d3c3be]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location} • {job.type}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="inline-flex items-center gap-1 font-medium text-(--paper) transition-colors hover:text-[#ff6869]"
                  >
                    <span>Ứng tuyển</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Khu vực Form ứng tuyển -> Bài test DISC (10') -> Kết quả */}
      <section
        id="apply-form"
        className="rounded-[1.25rem] border border-[#ff5845]/20 bg-[#f8f3ed] p-(--gutter) text-[#1a0b0a] md:rounded-[1.625rem]"
      >
        {step === "form" && (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
            <div>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.04em] text-[#dd231d]">
                Gửi CV / Portfolio của bạn
              </h2>
              <p className="mt-1.5 text-sm text-[#5c4340]">
                Sau khi nhấn Gửi thông tin, bài test DISC (10 phút) sẽ mở ra
                ngay để bạn hoàn thành.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <input
                  type="text"
                  {...register("fullName")}
                  placeholder="Họ và tên *"
                  className="w-full border-b border-[#1a0b0a]/35 bg-transparent py-3 text-sm outline-none placeholder:text-[#7a5f5b] focus:border-[#dd231d]"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-[#dd231d]">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  {...register("phone")}
                  placeholder="Số điện thoại *"
                  className="w-full border-b border-[#1a0b0a]/35 bg-transparent py-3 text-sm outline-none placeholder:text-[#7a5f5b] focus:border-[#dd231d]"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-[#dd231d]">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="Email *"
                  className="w-full border-b border-[#1a0b0a]/35 bg-transparent py-3 text-sm outline-none placeholder:text-[#7a5f5b] focus:border-[#dd231d]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#dd231d]">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <select
                  {...register("position")}
                  aria-label="Vị trí ứng tuyển"
                  className="w-full border-b border-[#1a0b0a]/35 bg-transparent py-3 text-sm outline-none focus:border-[#dd231d]"
                >
                  {JOB_POSITIONS.map((job) => (
                    <option key={job.id} value={job.title}>
                      {job.title}
                    </option>
                  ))}
                </select>
                {errors.position && (
                  <p className="mt-1.5 text-xs text-[#dd231d]">
                    {errors.position.message}
                  </p>
                )}
              </div>
            </div>

            {/* CV Upload & Portfolio Link */}
            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[auto_1fr_1fr]">
              <span className="pt-3 text-sm text-[#5c4340]">
                CV / Portfolio (5MB Max)
              </span>

              <div>
                <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#dd231d] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90">
                  <FileUp className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    {cvFile?.name || "Tải lên (.doc, .docx, .pdf)"}
                  </span>
                  <input
                    type="file"
                    accept=".doc,.docx,.pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setValue("cvFile", file, { shouldValidate: true });
                    }}
                  />
                </label>
                {errors.cvFile && (
                  <p className="mt-1.5 text-xs text-[#dd231d]">
                    {errors.cvFile.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="url"
                  {...register("portfolioUrl")}
                  placeholder="Hoặc dán link Portfolio / Behance / GitHub"
                  className="w-full border-b border-[#1a0b0a]/35 bg-transparent py-3 text-sm outline-none placeholder:text-[#7a5f5b] focus:border-[#dd231d]"
                />
                {errors.portfolioUrl && (
                  <p className="mt-1.5 text-xs text-[#dd231d]">
                    {errors.portfolioUrl.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <textarea
                rows={4}
                {...register("note")}
                placeholder="Nội dung giới thiệu ngắn về bạn..."
                className="w-full rounded-xl border border-[#1a0b0a]/30 bg-transparent p-4 text-sm outline-none placeholder:text-[#7a5f5b] focus:border-[#dd231d]"
              />
              {errors.note && (
                <p className="mt-1.5 text-xs text-[#dd231d]">
                  {errors.note.message}
                </p>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#1a0b0a] px-7 py-3.5 text-sm font-medium text-[#f8f3ed] transition-colors hover:bg-[#dd231d]"
              >
                <span>Gửi thông tin &amp; làm bài test DISC</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {step === "disc" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1a0b0a]/15 pb-4">
              <div>
                <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold tracking-[-0.04em] text-[#dd231d]">
                  Bài test nhanh DISC
                </h2>
                <p className="text-sm text-[#5c4340]">
                  Ứng viên: <strong>{submittedData?.fullName || "Bạn"}</strong>{" "}
                  • Vị trí: <strong>{submittedData?.position}</strong>
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#1a0b0a] px-5 py-2.5 text-base font-semibold tabular-nums text-[#f8f3ed]">
                <Clock className="h-4 w-4 text-[#ff5147]" />
                <span>{formattedTime}</span>
              </div>
            </div>

            <div className="space-y-5">
              {DISC_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[#1a0b0a]/15 bg-white/60 p-5"
                >
                  <p className="mb-3 text-sm font-semibold text-[#1a0b0a]">
                    Câu {q.id}. {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {q.options.map((opt) => {
                      const active = answers[q.id] === opt.type;
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: opt.type,
                            }))
                          }
                          className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            active
                              ? "border-[#dd231d] bg-[#dd231d] text-white"
                              : "border-[#1a0b0a]/15 bg-white text-[#2b1514] hover:border-[#dd231d]/60"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs text-[#5c4340]">
                Đã trả lời {Object.keys(answers).length}/{DISC_QUESTIONS.length}{" "}
                câu
              </span>
              <button
                type="button"
                onClick={handleFinishDisc}
                className="inline-flex items-center gap-2 rounded-full bg-[#dd231d] px-7 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Hoàn thành &amp; xem kết quả</span>
              </button>
            </div>
          </div>
        )}

        {step === "result" && resultType && (
          <div className="space-y-5 py-4 text-center">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#dd231d] text-2xl font-bold text-white">
              {resultType}
            </div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.04em] text-[#1a0b0a]">
              {DISC_PROFILES[resultType].title}
            </h2>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#dd231d]">
              {DISC_PROFILES[resultType].subtitle}
            </p>
            <p className="mx-auto max-w-152 text-sm leading-[1.6] text-[#4f3835]">
              {DISC_PROFILES[resultType].description}
            </p>
            <p className="text-xs text-[#7a5f5b]">
              Hồ sơ của bạn đã được ghi nhận cho vị trí{" "}
              <strong>{submittedData?.position}</strong>. Team Nhân sự sẽ liên
              hệ qua email <strong>{submittedData?.email}</strong> trong thời
              gian sớm nhất.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#1a0b0a]/30 px-5 py-2.5 text-xs font-medium text-[#1a0b0a] transition-colors hover:bg-[#1a0b0a] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Quay lại form ứng tuyển</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}