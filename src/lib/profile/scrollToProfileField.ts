import { animate } from 'framer-motion';

export const scrollToProfileField = (fieldId: string) => {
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
