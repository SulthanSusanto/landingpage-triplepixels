import Link from 'next/link';

function RollButton({
	text = 'Request a quote',
	href = '',
	className = '',
	isOnePage = false,
	...props
}) {
	if (isOnePage) {
		return (
			<a
				{...props}
				href={href}
				className="link-hover-anim underline align-middle"
				data-link-animate="y"
			>
				<span className="link-strong link-strong-unhovered">{text}</span>
				<span className="link-strong link-strong-hovered" aria-hidden="true">
					{text}
				</span>
			</a>
		);
	}
	return (
		<Link
			{...props}
			href={href}
			className={'link-hover-anim underline align-middle ' + className}
			data-link-animate="y"
		>
			<span className="link-strong link-strong-unhovered">{text}</span>
			<span className="link-strong link-strong-hovered" aria-hidden="true">
				{text}
			</span>
		</Link>
	);
}

export default RollButton;
