import React from 'react';

type Props = {
	title: string;
	percentage: number;
	completedCount: number;
	totalCount: number;
	description?: string;
};

const CompletionProgress = ({
	title,
	percentage,
	completedCount,
	totalCount,
	description,
}: Props) => {
	return (
		<div className='space-y-3'>
			<div className='flex items-center justify-between'>
				<h3 className='font-semibold'>{title}</h3>
				<span className='text-sm font-semibold'>{percentage}%</span>
			</div>

			<div className='h-2 w-full overflow-hidden rounded-full bg-gray-200'>
				<div
					className='h-full rounded-full bg-primary transition-all duration-300'
					style={{ width: `${percentage}%` }}
				/>
			</div>

			<div className='flex items-center justify-between text-sm text-muted-foreground'>
				<span>
					{completedCount} / {totalCount} completed
				</span>
				{description && <span>{description}</span>}
			</div>
		</div>
	);
};

export default CompletionProgress;
