export type DivisionType = "MENS_SINGLE" | "MENS_DOUBLE" | "MIXED_DOUBLE";
export type MatchStatus = "SCHEDULED" | "LIVE" | "FINISHED" | "CANCELLED";
export type SponsorTier = "GOLD" | "SILVER" | "MEDIA" | "ORGANIZER" | "OTHER";
export type MemberGender = "MALE" | "FEMALE" | "OTHER";

export type Division = {
  id: string;
  name: string;
  code: string;
  type: DivisionType;
  display_order: number;
};

export type ParticipantMember = {
  id: string;
  participant_id: string;
  full_name: string;
  gender: MemberGender;
  member_order: number;
};

export type Participant = {
  id: string;
  division_id: string;
  divisionType: DivisionType;
  name: string;
  seed?: number;
  note?: string;
  members: ParticipantMember[];
};

export type MatchScore = {
  set_number: number;
  participant_a_score: number;
  participant_b_score: number;
};

export type Match = {
  id: string;
  division_id: string;
  divisionType: DivisionType;
  match_code: string;
  round_name: string;
  participant_a?: Participant;
  participant_b?: Participant;
  scheduled_at?: string;
  court?: string;
  status: MatchStatus;
  winner_participant_id?: string;
  scores: MatchScore[];
};

export type Sponsor = {
  id: string;
  name: string;
  tier: SponsorTier;
  display_order: number;
};

