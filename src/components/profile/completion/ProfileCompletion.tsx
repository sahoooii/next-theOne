import { Member } from '@prisma/client';

import BasicInformation from './BasicInformation';
import AdditionalInformation from './AdditionalInformation';

import { AdditionalInformationValues } from '@/lib/profile/profileCompletion';

type Props = {
	member: Member;
	description: string;
	additionalInformation: AdditionalInformationValues;
};

const ProfileCompletion = ({
	member,
	description,
	additionalInformation,
}: Props) => {
	return (
		<div className='w-full rounded-lg border bg-white p-6 shadow-sm'>
			<BasicInformation member={member} description={description} />
			<div className='my-6 border-t' />

			<AdditionalInformation values={additionalInformation} />
		</div>
	);
};

export default ProfileCompletion;
