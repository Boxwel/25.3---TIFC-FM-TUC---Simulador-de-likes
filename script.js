document.addEventListener('DOMContentLoaded', function () {
	const likesSpan = document.getElementById('likes');
	const heartIcon = document.getElementById('heartIcon');

	if (!likesSpan || !heartIcon) return;

	let count = parseInt(likesSpan.textContent.trim(), 10) || 0;

	const btn = heartIcon.closest('.btn');
	if (!btn) return;

	btn.addEventListener('click', function (e) {
		e.preventDefault();
		const liked = heartIcon.classList.contains('text-danger');
		if (liked) {
			count = Math.max(0, count - 1);
			heartIcon.classList.remove('text-danger');
		} else {
			count = count + 1;
			heartIcon.classList.add('text-danger');
		}
		likesSpan.textContent = count;
	});
});
