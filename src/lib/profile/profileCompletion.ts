import { Member } from '@prisma/client';

type ProfileCompletionMember = Pick<
	Member,
	| 'image'
	| 'name'
	| 'dateOfBirth'
	| 'gender'
	| 'city'
	| 'country'
	| 'description'
	| 'height'
	| 'languages'
	| 'relationshipGoals'
	| 'hasKids'
	| 'wantsKids'
	| 'maritalStatus'
	| 'interests'
>;

type CompletionItem = {
	key: string;
	label: string;
	completed: boolean;
	weight?: number;
};

type CompletionResult = {
	percentage: number;
	completedCount: number;
	totalCount: number;
	items: CompletionItem[];
};

// 自己紹介文の最低文字数
const DESCRIPTION_MIN_LENGTH = 50;

// Basic profile completion
export const calculateProfileCompletion = (
	member: ProfileCompletionMember,
): CompletionResult => {
	const items: CompletionItem[] = [
		{
			key: 'photo',
			label: 'Profile Photo',
			completed: Boolean(member.image?.trim()),
			weight: 30,
		},
		{
			key: 'name',
			label: 'Name',
			completed: Boolean(member.name.trim()),
			weight: 10,
		},
		{
			key: 'dateOfBirth',
			label: 'Birthday',
			completed: Boolean(member.dateOfBirth),
			weight: 10,
		},
		{
			key: 'gender',
			label: 'Gender',
			completed: Boolean(member.gender),
			weight: 10,
		},
		{
			key: 'location',
			label: 'Location',
			completed: Boolean(member.city.trim() && member.country.trim()),
			weight: 10,
		},
		{
			key: 'description',
			label: 'About Me',
			completed: member.description.trim().length >= DESCRIPTION_MIN_LENGTH,
			weight: 30,
		},
	];

	const percentage = items.reduce(
		(total, item) => total + (item.completed ? (item.weight ?? 0) : 0),
		0,
	);

	const completedCount = items.filter((item) => item.completed).length;

	return {
		percentage,
		completedCount,
		totalCount: items.length,
		items,
	};
};

export type AdditionalInformationValues = {
	height: number | null | undefined;
	languages: string[] | undefined;
	relationshipGoals: Member['relationshipGoals'] | undefined;
	hasKids: boolean | null | undefined;
	wantsKids: Member['wantsKids'] | null | undefined;
	maritalStatus: Member['maritalStatus'] | null | undefined;
	interests: string[] | undefined;
};

// Additional information completion
export const calculateAdditionalInformation = (
	member: AdditionalInformationValues,
): CompletionResult => {
	const items: CompletionItem[] = [
		{
			key: 'height',
			label: 'Height',
			completed: member.height !== null,
		},
		{
			key: 'languages',
			label: 'Languages',
			completed: (member.languages ?? []).length > 0,
		},
		{
			key: 'relationshipGoals',
			label: 'Relationship Goals',
			completed: (member.relationshipGoals ?? []).length > 0,
		},
		{
			key: 'hasKids',
			label: 'Has Kids',
			completed: member.hasKids !== null,
		},
		{
			key: 'wantsKids',
			label: 'Wants Kids',
			completed: member.wantsKids !== null,
		},
		{
			key: 'maritalStatus',
			label: 'Marital Status',
			completed: member.maritalStatus !== null,
		},
		{
			key: 'interests',
			label: 'Interests',
			completed: (member.interests ?? []).length > 0,
		},
	];

	const completedCount = items.filter((item) => item.completed).length;

	return {
		percentage: Math.round((completedCount / items.length) * 100),
		completedCount,
		totalCount: items.length,
		items,
	};
};
