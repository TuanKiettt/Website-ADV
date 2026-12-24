import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_EXTENSIONS = [".doc", ".docx", ".pdf"];

export const recruitmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự)."),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+84)[0-9]{8,10}$/, "Số điện thoại không hợp lệ."),
  email: z.string().trim().email("Email không hợp lệ."),
  position: z.string().min(1, "Vui lòng chọn vị trí ứng tuyển."),
  portfolioUrl: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || z.string().url().safeParse(val).success,
      "Link Portfolio phải bắt đầu bằng http:// hoặc https://"
    ),
  cvFile: z
    .custom<File | undefined>()
    .refine((file) => {
      if (!file) return true;
      return file.size <= MAX_FILE_SIZE;
    }, "File CV không được vượt quá 5MB.")
    .refine((file) => {
      if (!file) return true;
      const lowerName = file.name.toLowerCase();
      return ACCEPTED_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    }, "Chỉ chấp nhận file .doc, .docx hoặc .pdf."),
  note: z.string().trim().max(1000, "Nội dung tối đa 1000 ký tự.").optional(),
});

export type RecruitmentFormValues = z.infer<typeof recruitmentSchema>;