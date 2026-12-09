import { FaRegCircle, FaCheck } from 'react-icons/fa';

import CompletionProgress from '@/components/profile/completion/CompletionProgress';

type Props = {
	photoCount: number;
	mainImageUrl?: string | null;
};

const PHOTO_GOAL = 3;

const PhotoCompletion = ({ photoCount, mainImageUrl }: Props) => {
	const hasMainPhoto = Boolean(mainImageUrl?.trim());

	const percentage = hasMainPhoto
		? Math.min(Math.round((photoCount / PHOTO_GOAL) * 100), 100)
		: 0;

	const completedCount = hasMainPhoto ? Math.min(photoCount, PHOTO_GOAL) : 0;

	return (
		<div className='w-full rounded-lg border bg-white p-6 shadow-sm mb-6'>
			<CompletionProgress
				title='Photo Completion'
				percentage={percentage}
				completedCount={completedCount}
				totalCount={PHOTO_GOAL}
			/>

			{percentage < 100 ? (
				<div className='space-y-3 mt-2'>
					<p className='text-sm font-medium'>Add More Photos</p>

					<div className='flex items-center gap-2 text-sm text-muted-foreground'>
						<FaRegCircle className='w-3.5 h-3.5 text-amber-500' />
						<span>
							Add {PHOTO_GOAL - completedCount} more{' '}
							{PHOTO_GOAL - completedCount === 1 ? 'photo' : 'photos'} to
							complete your photo collection.
						</span>
					</div>
				</div>
			) : (
				<p className='text-sm text-green-600 flex items-center gap-2 mt-2'>
					Photo collection completed
					<FaCheck className='w-4 h-4' />
				</p>
			)}
		</div>
	);
};

export default PhotoCompletion;
