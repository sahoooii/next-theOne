import { Member } from '@prisma/client';

import { calculateProfileCompletion } from '@/lib/profile/profileCompletion';
import CompletionProgress from './CompletionProgress';
import AdditionalInformation from './AdditionalInformation';
import AboutYouCompletionMessage from './AboutYouCompletionMessage';
import { AdditionalInformationValues } from '@/lib/profile/profileCompletion';

type Props = {
	member: Member;
	description: string;
	additionalInformation: AdditionalInformationValues;
};

const ProfileCompletion = ({ member, description, additionalInformation }: Props) => {
	const completion = calculateProfileCompletion({
		...member,
		description,
	});

	const descriptionLength = description.trim().length;
	const remainingCharacters = Math.max(0, 50 - descriptionLength);

	return (
		<div className='w-full rounded-lg border bg-white p-6 shadow-sm'>
			<div className='mb-5'>
				<h2 className='text-lg font-semibold'>Profile Completion</h2>
				<p className='mt-1 text-sm text-muted-foreground'>
					Complete your basic profile to reach 100%.
				</p>
			</div>

			<CompletionProgress
				title='Basic Information'
				percentage={completion.percentage}
				completedCount={completion.completedCount}
				totalCount={completion.totalCount}
			/>

			<div className='mt-4'>
				<AboutYouCompletionMessage
					remainingCharacters={remainingCharacters}
					descriptionLength={descriptionLength}
				/>
			</div>
			<div className='my-6 border-t' />

			<AdditionalInformation values={additionalInformation} />
		</div>
	);
};

export default ProfileCompletion;
