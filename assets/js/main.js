// publications page: filter papers by topic

const filters = document.querySelectorAll('.filters button');

filters.forEach(button => {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;

    filters.forEach(b => b.setAttribute('aria-pressed', b === button));

    document.querySelectorAll('.pub').forEach(pub => {
      pub.hidden = topic !== 'all' && pub.dataset.topic !== topic;
    });

    // hide the year if none of its papers are left
    document.querySelectorAll('.year-group').forEach(group => {
      group.hidden = !group.querySelector('.pub:not([hidden])');
    });
  });
});
