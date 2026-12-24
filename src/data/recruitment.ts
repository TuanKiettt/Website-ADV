export interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  deadline: string; // DD/MM/YYYY
  summary: string;
}

export interface DiscQuestion {
  id: number;
  prompt: string;
  options: {
    type: "D" | "I" | "S" | "C";
    label: string;
  }[];
}

export const JOB_POSITIONS: JobPosition[] = [
  {
    id: "content-creative",
    title: "Content Creative",
    department: "Creative",
    type: "Full-time",
    location: "TP. HCM",
    deadline: "31/01/2027",
    summary:
      "Lên ý tưởng chiến dịch, viết kịch bản social media, TVC và nội dung thương hiệu.",
  },
  {
    id: "graphic-design",
    title: "Graphic Designer",
    department: "Design",
    type: "Full-time",
    location: "TP. HCM",
    deadline: "15/02/2027",
    summary:
      "Thiết kế key visual, ấn phẩm social, layout sự kiện và tài liệu thuyết trình khách hàng.",
  },
  {
    id: "frontend-intern",
    title: "Frontend Developer Intern",
    department: "Event Technology",
    type: "Internship",
    location: "TP. HCM",
    deadline: "28/02/2027",
    summary:
      "Phối hợp xây dựng landing page, web tương tác sự kiện bằng React/Next.js và Tailwind CSS.",
  },
];

export const DISC_QUESTIONS: DiscQuestion[] = [
  {
    id: 1,
    prompt: "Khi bắt đầu một dự án mới có thời hạn gấp, bạn thường:",
    options: [
      { type: "D", label: "Chốt nhanh mục tiêu và phân việc để chạy ngay." },
      { type: "I", label: "Tạo năng lượng cho cả nhóm và brainstorming ý tưởng mới." },
      { type: "S", label: "Giữ nhịp ổn định, hỗ trợ mọi người phối hợp ăn ý." },
      { type: "C", label: "Lập checklist chi tiết và kiểm tra rủi ro trước khi làm." },
    ],
  },
  {
    id: 2,
    prompt: "Trong môi trường agency, điều gì giúp bạn làm việc hiệu quả nhất?",
    options: [
      { type: "D", label: "Được trao quyền tự quyết và thử thách với mục tiêu lớn." },
      { type: "I", label: "Được giao tiếp, chia sẻ ý tưởng và ghi nhận sáng tạo." },
      { type: "S", label: "Đội ngũ thân thiện, hỗ trợ nhau và quy trình rõ ràng." },
      { type: "C", label: "Thông tin chính xác, tiêu chuẩn chất lượng rõ ràng." },
    ],
  },
  {
    id: 3,
    prompt: "Khi xảy ra bất đồng ý kiến trong buổi họp, bạn có xu hướng:",
    options: [
      { type: "D", label: "Nói thẳng quan điểm và hướng tới quyết định cuối cùng." },
      { type: "I", label: "Thuyết phục bằng câu chuyện và làm dịu bầu không khí." },
      { type: "S", label: "Lắng nghe các bên để tìm phương án dung hòa." },
      { type: "C", label: "Dựa vào số liệu, dẫn chứng logic để phân tích." },
    ],
  },
  {
    id: 4,
    prompt: "Điểm mạnh nổi bật nhất của bạn khi làm việc nhóm là:",
    options: [
      { type: "D", label: "Quyết đoán, tập trung vào kết quả." },
      { type: "I", label: "Truyền cảm hứng, kết nối mọi người." },
      { type: "S", label: "Kiên nhẫn, đáng tin cậy." },
      { type: "C", label: "Tỉ mỉ, đảm bảo độ chính xác cao." },
    ],
  },
];

export const DISC_PROFILES: Record<
  "D" | "I" | "S" | "C",
  { title: string; subtitle: string; description: string }
> = {
  D: {
    title: "Nhóm D — Dominance (Thống lĩnh)",
    subtitle: "Quyết đoán • Tập trung kết quả • Dẫn dắt",
    description:
      "Bạn hành động nhanh, thích chinh phục thử thách và thường chủ động dẫn dắt tiến độ trong các dự án áp lực cao.",
  },
  I: {
    title: "Nhóm I — Influence (Ảnh hưởng)",
    subtitle: "Nhiệt huyết • Sáng tạo • Kết nối",
    description:
      "Bạn có năng lượng tích cực, giỏi giao tiếp và dễ dàng tạo động lực, lan tỏa ý tưởng mới trong tập thể.",
  },
  S: {
    title: "Nhóm S — Steadiness (Kiên định)",
    subtitle: "Ổn định • Hợp tác • Tận tâm",
    description:
      "Bạn là điểm tựa vững chắc của team, luôn lắng nghe, giữ sự hòa hợp và hoàn thành công việc đều đặn, đáng tin cậy.",
  },
  C: {
    title: "Nhóm C — Conscientiousness (Tuân thủ)",
    subtitle: "Tỉ mỉ • Logic • Chuẩn xác",
    description:
      "Bạn đề cao chất lượng, phân tích kỹ lưỡng trước khi hành động và đảm bảo mọi chi tiết đều đạt tiêu chuẩn cao.",
  },
};