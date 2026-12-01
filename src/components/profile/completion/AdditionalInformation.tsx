import { Member } from '@prisma/client';
import { calculateAdditionalInformation } from '@/lib/profile/profileCompletion';
import CompletionProgress from './CompletionProgress';

type Props = {
  member: Member;
};

const AdditionalInformation = ({ member }: Props) => {
	const additionalInfo = calculateAdditionalInformation(member);
	console.log(additionalInfo);
	return  <CompletionProgress
      title='Additional Information'
      percentage={additionalInfo.percentage}
      completedCount={additionalInfo.completedCount}
      totalCount={additionalInfo.totalCount}
      description='Add more details to help others get to know you.'
    />;
};

export default AdditionalInformation;
