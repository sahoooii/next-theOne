import { animate } from 'framer-motion';

import { calculateAdditionalInformation } from '@/lib/profile/profileCompletion';
import CompletionProgress from './CompletionProgress';
import { AdditionalInformationValues } from '@/lib/profile/profileCompletion';

import { FaRegCircle, FaCheck } from 'react-icons/fa';

type Props = {
	values: AdditionalInformationValues;
};

const AdditionalInformation = ({ values }: Props) => {
	const additionalInfo = calculateAdditionalInformation(values);

	const incompleteItems = additionalInfo.items.filter(
		(item) => !item.completed,
	);

	const handleScrollToField = (fieldId: string) => {
		const element = document.getElementById(fieldId);

		if (!element) return;

		element.scrollIntoView({
			behavior: 'smooth',
			block: 'center',
		});

		animate(
			element,
			{
				backgroundColor: ['rgba(59, 130, 246, 0.12)', 'rgba(59, 130, 246, 0)'],
				boxShadow: [
					'0 0 0 1px rgba(59, 130, 246, 0.25)',
					'0 0 0 1px rgba(59, 130, 246, 0)',
				],
			},
			{
				duration: 1.5,
				ease: 'easeOut',
			},
		);
	};

	return (
		<div className='space-y-4'>
			<CompletionProgress
				title='Additional Information'
				percentage={additionalInfo.percentage}
				completedCount={additionalInfo.completedCount}
				totalCount={additionalInfo.totalCount}
				description='Add more details to help others get to know you.'
			/>

			{incompleteItems.length > 0 ? (
				<div className='space-y-3'>
					<p className='text-sm font-medium'>Add More Details</p>

					<ul className='space-y-2'>
						{incompleteItems.map((item) => (
							<li key={item.key}>
								<button
									type='button'
									onClick={() => handleScrollToField(item.key)}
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
				<p className='text-sm text-green-600 flex items-center gap-2'>
					All additional information completed
					<FaCheck className='w-4 h-4' />
				</p>
			)}
		</div>
	);
};

export default AdditionalInformation;
