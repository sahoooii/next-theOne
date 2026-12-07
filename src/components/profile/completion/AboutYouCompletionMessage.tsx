import { FaCheck } from 'react-icons/fa';

type Props = {
	remainingCharacters: number;
	descriptionLength: number;
};

const AboutYouCompletionMessage = ({
	remainingCharacters,
	descriptionLength,
}: Props) => {
	return (
		<div className='text-sm text-muted-foreground'>
			{remainingCharacters > 0 ? (
				descriptionLength === 0 ? (
					<p className='text-sm text-red-400'>
						Add your introduction to complete your profile.
					</p>
				) : (
					<p>
						<span className='font-bold'>About Me: </span>
						<span className='text-sm text-red-500'>{remainingCharacters} </span>
						more characters to complete your profile. <br />
						Add your hobbies or how you spend your free time.
					</p>
				)
			) : (
				<p className='text-green-600 flex items-center gap-2'>
					About Me Completed <FaCheck className='w-4 h-4' />
				</p>
			)}
		</div>
	);
};

export default AboutYouCompletionMessage;
