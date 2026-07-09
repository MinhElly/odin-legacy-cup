import type { Division, Match, Participant, Sponsor } from "@/types/database";

export const divisions: Division[] = [
  { id: "div-ms", name: "Đơn nam", code: "DON_NAM", type: "MENS_SINGLE", display_order: 1 },
  { id: "div-md", name: "Đôi nam", code: "DOI_NAM", type: "MENS_DOUBLE", display_order: 2 },
  { id: "div-mx", name: "Đôi nam nữ", code: "DOI_NAM_NU", type: "MIXED_DOUBLE", display_order: 3 },
];

export const participants: Participant[] = [
  {
    id: "p-ms-a",
    division_id: "div-ms",
    divisionType: "MENS_SINGLE",
    name: "Nguyễn Văn A",
    seed: 1,
    members: [{ id: "m-ms-a", participant_id: "p-ms-a", full_name: "Nguyễn Văn A", gender: "MALE", member_order: 1 }],
  },
  {
    id: "p-ms-b",
    division_id: "div-ms",
    divisionType: "MENS_SINGLE",
    name: "Trần Văn B",
    seed: 2,
    members: [{ id: "m-ms-b", participant_id: "p-ms-b", full_name: "Trần Văn B", gender: "MALE", member_order: 1 }],
  },
  {
    id: "p-md-thor",
    division_id: "div-md",
    divisionType: "MENS_DOUBLE",
    name: "Team Thor",
    seed: 1,
    members: [
      { id: "m-thor-1", participant_id: "p-md-thor", full_name: "Phạm Minh Thor", gender: "MALE", member_order: 1 },
      { id: "m-thor-2", participant_id: "p-md-thor", full_name: "Lê Hoàng Sấm", gender: "MALE", member_order: 2 },
    ],
  },
  {
    id: "p-md-loki",
    division_id: "div-md",
    divisionType: "MENS_DOUBLE",
    name: "Team Loki",
    seed: 2,
    members: [
      { id: "m-loki-1", participant_id: "p-md-loki", full_name: "Đỗ Anh Loki", gender: "MALE", member_order: 1 },
      { id: "m-loki-2", participant_id: "p-md-loki", full_name: "Vũ Nam Ảnh", gender: "MALE", member_order: 2 },
    ],
  },
  {
    id: "p-mx-odin",
    division_id: "div-mx",
    divisionType: "MIXED_DOUBLE",
    name: "Team Odin",
    seed: 1,
    members: [
      { id: "m-odin-1", participant_id: "p-mx-odin", full_name: "Bùi Đức Odin", gender: "MALE", member_order: 1 },
      { id: "m-odin-2", participant_id: "p-mx-odin", full_name: "Ngô Minh Ánh", gender: "FEMALE", member_order: 2 },
    ],
  },
  {
    id: "p-mx-freya",
    division_id: "div-mx",
    divisionType: "MIXED_DOUBLE",
    name: "Team Freya",
    seed: 2,
    members: [
      { id: "m-freya-1", participant_id: "p-mx-freya", full_name: "Hoàng Nam Bắc", gender: "MALE", member_order: 1 },
      { id: "m-freya-2", participant_id: "p-mx-freya", full_name: "Trần Khánh Freya", gender: "FEMALE", member_order: 2 },
    ],
  },
];

const byId = Object.fromEntries(participants.map((participant) => [participant.id, participant]));

export const matches: Match[] = [
  {
    id: "match-1",
    division_id: "div-ms",
    divisionType: "MENS_SINGLE",
    match_code: "ODIN-MS-001",
    round_name: "Vòng bảng",
    participant_a: byId["p-ms-a"],
    participant_b: byId["p-ms-b"],
    scheduled_at: "2026-03-15T08:30:00+07:00",
    court: "Court 1",
    status: "SCHEDULED",
    scores: [],
  },
  {
    id: "match-2",
    division_id: "div-md",
    divisionType: "MENS_DOUBLE",
    match_code: "ODIN-MD-001",
    round_name: "Vòng bảng",
    participant_a: byId["p-md-thor"],
    participant_b: byId["p-md-loki"],
    scheduled_at: "2026-03-15T09:15:00+07:00",
    court: "Court 2",
    status: "LIVE",
    scores: [
      { set_number: 1, participant_a_score: 11, participant_b_score: 7 },
      { set_number: 2, participant_a_score: 4, participant_b_score: 5 },
    ],
  },
  {
    id: "match-3",
    division_id: "div-mx",
    divisionType: "MIXED_DOUBLE",
    match_code: "ODIN-MX-001",
    round_name: "Vòng bảng",
    participant_a: byId["p-mx-odin"],
    participant_b: byId["p-mx-freya"],
    scheduled_at: "2026-03-15T10:00:00+07:00",
    court: "Court 1",
    status: "SCHEDULED",
    scores: [],
  },
  {
    id: "match-4",
    division_id: "div-md",
    divisionType: "MENS_DOUBLE",
    match_code: "ODIN-MD-002",
    round_name: "Bán kết",
    participant_a: byId["p-md-thor"],
    participant_b: byId["p-md-loki"],
    scheduled_at: "2026-03-15T11:00:00+07:00",
    court: "Court 3",
    status: "FINISHED",
    winner_participant_id: "p-md-thor",
    scores: [
      { set_number: 1, participant_a_score: 11, participant_b_score: 7 },
      { set_number: 2, participant_a_score: 9, participant_b_score: 11 },
      { set_number: 3, participant_a_score: 11, participant_b_score: 6 },
    ],
  },
];

export const sponsors: Sponsor[] = [
  { id: "s-gold", name: "Valhalla Sports", tier: "GOLD", display_order: 1 },
  { id: "s-silver", name: "HOLA Active", tier: "SILVER", display_order: 2 },
  { id: "s-media", name: "Student Media Hub", tier: "MEDIA", display_order: 3 },
  { id: "s-org", name: "ODIN Legacy Crew", tier: "ORGANIZER", display_order: 4 },
];

