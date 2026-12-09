import { useRouter } from 'next/navigation';

import { Member } from '@prisma/client';

import CompletionProgress from './CompletionProgress';
import AboutMeCompletionMessage from './AboutMeCompletionMessage';

import { calculateProfileCompletion } from '@/lib/profile/profileCompletion';
import { scrollToProfileField } from '@/lib/profile/scrollToProfileField';

import { FaRegCircle, FaCheck } from 'react-icons/fa';

type Props = {
	member: Member;
	description: string;
};

const BasicInformation = ({ member, description }: Props) => {
	const router = useRouter();

	const completion = calculateProfileCompletion({
		...member,
		description,
	});

	const incompleteItems = completion.items.filter((item) => !item.completed);

	const descriptionLength = description.trim().length;
	const remainingCharacters = Math.max(0, 50 - descriptionLength);

	const handleItemClick = (fieldId: string) => {
		if (fieldId === 'photo') {
			router.push('/members/edit/photos');
			return;
		}

		scrollToProfileField(fieldId);
	};

	return (
		<div className='space-y-4'>
			<CompletionProgress
				title='Basic Information'
				percentage={completion.percentage}
				completedCount={completion.completedCount}
				totalCount={completion.totalCount}
				description='Complete your basic profile to reach 100%.'
			/>

			{incompleteItems.length > 0 ? (
				<div className='space-y-3'>
					<p className='text-sm font-medium'>Add More Details</p>

					<ul className='space-y-2'>
						{incompleteItems.map((item) => (
							<li key={item.key}>
								<button
									type='button'
									onClick={() => handleItemClick(item.key)}
									className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors'
								>
									<FaRegCircle className='w-3.5 h-3.5 text-amber-500' />
									<span>{item.label}</span>
								</button>
							</li>
						))}
					</ul>
				</div>
			) : (
				<p className='flex items-center gap-2 text-sm text-green-600'>
					All basic information completed
					<FaCheck className='w-4 h-4' />
				</p>
			)}
			<div>
				<AboutMeCompletionMessage
					remainingCharacters={remainingCharacters}
					descriptionLength={descriptionLength}
				/>
			</div>
		</div>
	);
};

export default BasicInformation;
