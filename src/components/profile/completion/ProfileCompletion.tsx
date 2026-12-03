import { Member } from '@prisma/client';

import { calculateProfileCompletion } from '@/lib/profile/profileCompletion';
import CompletionProgress from './CompletionProgress';
import AdditionalInformation from './AdditionalInformation';

type Props = {
	member: Member;
};

const ProfileCompletion = ({ member }: Props) => {
	const completion = calculateProfileCompletion(member);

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

			<div className='my-6 border-t' />

			<AdditionalInformation member={member} />
		</div>
	);
};

export default ProfileCompletion;
